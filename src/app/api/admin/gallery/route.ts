import { NextResponse } from "next/server";
import { unlink } from "node:fs/promises";
import path from "node:path";
import { getGallery, saveGallery, UPLOADS_DIR } from "@/lib/store";
import type { GalleryItem } from "@/data/tours";

export async function GET() {
  const items = await getGallery();
  return NextResponse.json({ ok: true, items });
}

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<GalleryItem>;
  const title = (body.title || "").trim();
  const location = (body.location || "").trim();
  const image = (body.image || "").trim();

  if (!title || !location || !image) {
    return NextResponse.json(
      { ok: false, error: "Title, location and image are required." },
      { status: 400 }
    );
  }

  const items = await getGallery();
  const newItem: GalleryItem = {
    id: `img-${Date.now()}`,
    title,
    location,
    category:
      body.category === "culture" || body.category === "highlands" || body.category === "coast-wildlife"
        ? body.category
        : "culture",
    image,
    aspect: body.aspect === "portrait" ? "portrait" : "landscape",
    routeMatch: (body.routeMatch || "Custom Sri Lanka itinerary").trim(),
  };

  items.unshift(newItem);
  await saveGallery(items);
  return NextResponse.json({ ok: true, item: newItem });
}

export async function PUT(request: Request) {
  const body = (await request.json()) as Partial<GalleryItem>;
  if (!body.id) {
    return NextResponse.json({ ok: false, error: "Missing item id." }, { status: 400 });
  }

  const items = await getGallery();
  const idx = items.findIndex((i) => i.id === body.id);
  if (idx === -1) {
    return NextResponse.json({ ok: false, error: "Image not found." }, { status: 404 });
  }

  items[idx] = {
    ...items[idx],
    title: body.title?.trim() || items[idx].title,
    location: body.location?.trim() || items[idx].location,
    category:
      body.category === "culture" || body.category === "highlands" || body.category === "coast-wildlife"
        ? body.category
        : items[idx].category,
    image: body.image?.trim() || items[idx].image,
    aspect: body.aspect === "portrait" || body.aspect === "landscape" ? body.aspect : items[idx].aspect,
    routeMatch: body.routeMatch?.trim() || items[idx].routeMatch,
  };

  await saveGallery(items);
  return NextResponse.json({ ok: true, item: items[idx] });
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ ok: false, error: "Missing id." }, { status: 400 });
  }

  const items = await getGallery();
  const target = items.find((i) => i.id === id);
  const nextItems = items.filter((i) => i.id !== id);
  await saveGallery(nextItems);

  // Clean up local uploaded file if it came from /api/uploads/
  if (target?.image.startsWith("/api/uploads/")) {
    const filename = path.basename(target.image);
    try {
      await unlink(path.join(UPLOADS_DIR, filename));
    } catch {
      // Ignore if already deleted
    }
  }

  return NextResponse.json({ ok: true });
}
