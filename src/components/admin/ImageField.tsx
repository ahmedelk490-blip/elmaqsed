"use client";
import { useState } from "react";

/** Picture field: upload from the device or paste a path; the saved value is the picture's address. */
export default function ImageField({ name, value }: { name: string; value: string }) {
  const [url, setUrl] = useState(value);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  async function upload(file: File | undefined) {
    if (!file) return;
    setBusy(true); setErr("");
    const fd = new FormData();
    fd.append("file", file);
    try {
      const r = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const j = await r.json();
      if (j.url) setUrl(j.url); else setErr(j.error || "تعذّر رفع الصورة");
    } catch { setErr("تعذّر رفع الصورة"); }
    setBusy(false);
  }
  return (
    <span className="mt-1 flex items-center gap-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {url ? <img src={url} alt="" className="h-16 w-24 shrink-0 rounded-lg border border-slate-200 object-cover" /> : <span className="h-16 w-24 shrink-0 rounded-lg border border-dashed border-slate-300" />}
      <span className="min-w-0 flex-1">
        <input name={name} value={url} onChange={(e) => setUrl(e.target.value)} dir="ltr" className="a-input" />
        <span className="mt-2 flex flex-wrap items-center gap-2 text-sm">
          <label className="a-btn cursor-pointer !px-3 !py-1.5 text-sm">
            {busy ? "جارٍ الرفع…" : "رفع صورة من الجهاز"}
            <input type="file" accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={(e) => upload(e.target.files?.[0])} className="sr-only" />
          </label>
          {err && <span role="alert" className="text-red-600">{err}</span>}
        </span>
      </span>
    </span>
  );
}
