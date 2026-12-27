import { NextResponse } from "next/server";
import { getReviews, saveReviews, type ReviewItem } from "@/lib/store";

export async function GET() {
  const items = await getReviews(false);
  return NextResponse.json({ ok: true, items });
}

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<ReviewItem>;
  const author = (body.author || "").trim();
  const comment = (body.comment || "").trim();

  if (!author || !comment) {
    return NextResponse.json(
      { ok: false, error: "Reviewer name and review text are required." },
      { status: 400 }
    );
  }

  const items = await getReviews(false);
  const rating = Math.min(5, Math.max(1, Number(body.rating) || 5));
  const newItem: ReviewItem = {
    id: `rev-${Date.now()}`,
    author,
    country: (body.country || "").trim(),
    rating,
    tour: (body.tour || "Private Sri Lanka Tour").trim(),
    source:
      body.source === "Google" ||
      body.source === "Booking.com" ||
      body.source === "Guest Diary"
        ? body.source
        : "Direct",
    comment,
    date: (body.date || new Date().toISOString().slice(0, 10)).trim(),
    approved: body.approved !== false,
  };

  items.unshift(newItem);
  await saveReviews(items);
  return NextResponse.json({ ok: true, item: newItem });
}

export async function PUT(request: Request) {
  const body = (await request.json()) as Partial<ReviewItem>;
  if (!body.id) {
    return NextResponse.json({ ok: false, error: "Missing review id." }, { status: 400 });
  }

  const items = await getReviews(false);
  const idx = items.findIndex((i) => i.id === body.id);
  if (idx === -1) {
    return NextResponse.json({ ok: false, error: "Review not found." }, { status: 404 });
  }

  items[idx] = {
    ...items[idx],
    author: body.author?.trim() || items[idx].author,
    country: body.country !== undefined ? body.country.trim() : items[idx].country,
    rating: body.rating ? Math.min(5, Math.max(1, Number(body.rating))) : items[idx].rating,
    tour: body.tour?.trim() || items[idx].tour,
    source:
      body.source === "Google" || body.source === "Booking.com" || body.source === "Direct"
        ? body.source
        : items[idx].source,
    comment: body.comment?.trim() || items[idx].comment,
    date: body.date?.trim() || items[idx].date,
    approved: typeof body.approved === "boolean" ? body.approved : items[idx].approved,
  };

  await saveReviews(items);
  return NextResponse.json({ ok: true, item: items[idx] });
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ ok: false, error: "Missing id." }, { status: 400 });
  }

  const items = await getReviews(false);
  await saveReviews(items.filter((i) => i.id !== id));
  return NextResponse.json({ ok: true });
}
