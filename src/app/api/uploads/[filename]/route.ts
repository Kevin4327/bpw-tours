import { NextResponse } from "next/server";
import { open, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { UPLOADS_DIR } from "@/lib/store";

const MIME: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mov": "video/quicktime",
};

export async function GET(
  request: Request,
  { params }: { params: Promise<{ filename: string }> }
) {
  const { filename } = await params;
  const safeName = path.basename(filename);
  const ext = path.extname(safeName).toLowerCase();
  const contentType = MIME[ext];

  if (!contentType) {
    return NextResponse.json({ error: "Unsupported media type" }, { status: 400 });
  }

  const filePath = path.join(UPLOADS_DIR, safeName);

  try {
    const info = await stat(filePath);
    const total = info.size;
    const rangeHeader = request.headers.get("range");

    if (rangeHeader && contentType.startsWith("video/")) {
      const match = /bytes=(\d*)-(\d*)/.exec(rangeHeader);
      const start = match && match[1] ? parseInt(match[1], 10) : 0;
      const requestedEnd = match && match[2] ? parseInt(match[2], 10) : total - 1;
      const end = Math.min(total - 1, Math.max(start, requestedEnd));
      const chunkSize = end - start + 1;

      const handle = await open(filePath, "r");
      try {
        const buf = Buffer.alloc(chunkSize);
        await handle.read(buf, 0, chunkSize, start);
        return new NextResponse(buf, {
          status: 206,
          headers: {
            "Content-Type": contentType,
            "Content-Range": `bytes ${start}-${end}/${total}`,
            "Accept-Ranges": "bytes",
            "Content-Length": String(chunkSize),
            "Cache-Control": "public, max-age=31536000, immutable",
          },
        });
      } finally {
        await handle.close();
      }
    }

    const buffer = await readFile(filePath);
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Accept-Ranges": "bytes",
        "Content-Length": String(total),
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return NextResponse.json({ error: "Media not found" }, { status: 404 });
  }
}
