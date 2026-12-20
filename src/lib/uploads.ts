import os from "node:os";
import path from "node:path";

// Photos uploaded from the control panel live next to the site data (outside the app folder), so a redeploy keeps them.
export const UPLOAD_DIR = process.env.UPLOAD_DIR || (process.env.NODE_ENV === "production" ? path.join(os.homedir(), "elmaqsed-data", "uploads") : path.join(process.cwd(), ".data", "uploads"));
export const SAFE_NAME = /^[a-z0-9-]+\.(webp|jpg|png)$/;
