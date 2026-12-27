import { NextResponse } from "next/server";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { UPLOADS_DIR } from "@/lib/store";

const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const VIDEO_EXT = new Set([".mp4", ".webm", ".mov"]);
const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_VIDEO_BYTES = 50 * 1024 * 1024; // 50 MB

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ ok: false, error: "No file provided." }, { status: 400 });
    }

    const origExt = path.extname(file.name).toLowerCase() || ".jpg";
    const isVideo = VIDEO_EXT.has(origExt) || file.type.startsWith("video/");
    const ext = isVideo
      ? VIDEO_EXT.has(origExt)
        ? origExt
        : ".mp4"
      : IMAGE_EXT.has(origExt)
        ? origExt
        : ".jpg";

    const maxBytes = isVideo ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES;
    if (file.size > maxBytes) {
      return NextResponse.json(
        { ok: false, error: `File must be under ${isVideo ? "50 MB" : "10 MB"}.` },
        { status: 400 }
      );
    }

    const base =
      path
        .basename(file.name, origExt)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
        .slice(0, 40) || (isVideo ? "video" : "photo");

    const uniqueName = `${base}-${Date.now()}${ext}`;
    await mkdir(UPLOADS_DIR, { recursive: true });
    const bytes = Buffer.from(await file.arrayBuffer());
    await writeFile(path.join(UPLOADS_DIR, uniqueName), bytes);

    return NextResponse.json({
      ok: true,
      url: `/api/uploads/${uniqueName}`,
      filename: uniqueName,
      kind: isVideo ? "video" : "image",
    });
  } catch {
    return NextResponse.json({ ok: false, error: "Could not save uploaded file." }, { status: 500 });
  }
}
