import { promises as fs } from "node:fs";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { getSession } from "@/lib/auth";
import { UPLOAD_DIR } from "@/lib/storage";

const ALLOWED = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif", ".pdf"]);
const MAX_BYTES = 15 * 1024 * 1024;

export async function POST(req: Request) {
  if (!(await getSession())) return Response.json({ error: "Not authorised" }, { status: 401 });

  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return Response.json({ error: "No file received" }, { status: 400 });

  const ext = path.extname(file.name).toLowerCase();
  if (!ALLOWED.has(ext)) {
    return Response.json(
      {
        error: "Only JPG, PNG, WEBP, GIF, AVIF images or PDF documents are allowed",
      },
      { status: 400 },
    );
  }
  if (file.size > MAX_BYTES) return Response.json({ error: "File is larger than 15 MB" }, { status: 400 });

  const base =
    path
      .basename(file.name, ext)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 50) || "file";
  const name = `${base}-${randomBytes(4).toString("hex")}${ext}`;

  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  await fs.writeFile(path.join(UPLOAD_DIR, name), Buffer.from(await file.arrayBuffer()));
  return Response.json({ url: `/media/${name}` });
}
