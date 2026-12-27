import { NextResponse } from "next/server";
import { unlink } from "node:fs/promises";
import path from "node:path";
import { getVideos, saveVideos, UPLOADS_DIR, type VideoMoment } from "@/lib/store";

export async function GET() {
  const items = await getVideos();
  return NextResponse.json({ ok: true, items });
}

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<VideoMoment>;
  const title = (body.title || "").trim();
  const location = (body.location || "").trim();
  const videoUrl = (body.videoUrl || "").trim();
  const posterUrl = (body.posterUrl || "/images/hero.jpg").trim();

  if (!title || !videoUrl) {
    return NextResponse.json(
      { ok: false, error: "Title and video file/URL are required." },
      { status: 400 }
    );
  }

  const items = await getVideos();
  const newItem: VideoMoment = {
    id: `vid-${Date.now()}`,
    title,
    location: location || "Sri Lanka",
    duration: (body.duration || "").trim(),
    videoUrl,
    posterUrl,
    routeMatch: (body.routeMatch || "Custom Sri Lanka itinerary").trim(),
  };

  items.unshift(newItem);
  await saveVideos(items);
  return NextResponse.json({ ok: true, item: newItem });
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ ok: false, error: "Missing video id." }, { status: 400 });
  }

  const items = await getVideos();
  const target = items.find((i) => i.id === id);
  await saveVideos(items.filter((i) => i.id !== id));

  for (const url of [target?.videoUrl, target?.posterUrl]) {
    if (url && url.startsWith("/api/uploads/")) {
      try {
        await unlink(path.join(UPLOADS_DIR, path.basename(url)));
      } catch {
        // Ignore if already removed
      }
    }
  }

  return NextResponse.json({ ok: true });
}
