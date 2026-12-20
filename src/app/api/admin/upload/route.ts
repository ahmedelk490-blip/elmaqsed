import { promises as fs } from "node:fs";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { isAuthed } from "@/lib/auth";
import { UPLOAD_DIR } from "@/lib/uploads";

const MAX = 12 * 1024 * 1024;

/** Kind of picture from its first bytes (the browser's own type is not trusted). */
function sniff(b: Buffer): "jpg" | "png" | "webp" | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "jpg";
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  if (b.subarray(0, 4).toString() === "RIFF" && b.subarray(8, 12).toString() === "WEBP") return "webp";
  return null;
}

export async function POST(req: Request) {
  if (!(await isAuthed())) return Response.json({ error: "سجّل الدخول أولاً" }, { status: 401 });
  const file = (await req.formData()).get("file");
  if (!(file instanceof File)) return Response.json({ error: "لم يتم اختيار صورة" }, { status: 400 });
  if (file.size > MAX) return Response.json({ error: "الصورة أكبر من 12 ميجا" }, { status: 400 });
  let buf: Buffer = Buffer.from(await file.arrayBuffer());
  let ext = sniff(buf);
  if (!ext) return Response.json({ error: "الصيغ المقبولة: JPG أو PNG أو WebP" }, { status: 400 });
  try {
    // shrink big photos to a fast WebP when sharp is available; otherwise keep the original file
    const sharp = (await import("sharp")).default;
    buf = await sharp(buf).rotate().resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true }).webp({ quality: 80 }).toBuffer();
    ext = "webp";
  } catch {}
  const name = `${Date.now().toString(36)}-${randomBytes(4).toString("hex")}.${ext}`;
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  await fs.writeFile(path.join(UPLOAD_DIR, name), buf);
  return Response.json({ url: `/media/${name}` });
}
