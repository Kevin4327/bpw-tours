import { NextResponse } from "next/server";
import { getReviews, saveReviews, type ReviewItem } from "@/lib/store";

export async function GET() {
  const items = await getReviews(true);
  return NextResponse.json({ ok: true, items });
}

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<ReviewItem>;
  const author = (body.author || "").trim().slice(0, 80);
  const country = (body.country || "").trim().slice(0, 60);
  const comment = (body.comment || "").trim().slice(0, 800);
  const tour = (body.tour || "Private Sri Lanka Tour").trim().slice(0, 120);

  if (!author) {
    return NextResponse.json({ ok: false, error: "Please enter your name." }, { status: 400 });
  }
  if (!comment || comment.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Please share a few words about your trip." },
      { status: 400 }
    );
  }

  const items = await getReviews(false);
  const rating = Math.min(5, Math.max(1, Number(body.rating) || 5));

  const newReview: ReviewItem = {
    id: `rev-${Date.now()}`,
    author,
    country,
    rating,
    tour,
    source: "Direct",
    comment,
    date: new Date().toISOString().slice(0, 10),
    // Pending moderation in /admin so spam doesn't auto-publish
    approved: false,
  };

  items.unshift(newReview);
  await saveReviews(items);
  return NextResponse.json({ ok: true, id: newReview.id });
}
