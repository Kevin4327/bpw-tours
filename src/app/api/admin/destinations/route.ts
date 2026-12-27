import { NextResponse } from "next/server";
import { getDestinations, saveDestinations } from "@/lib/store";
import type { DestinationItem } from "@/data/tours";

export async function GET() {
  const items = await getDestinations();
  return NextResponse.json({ ok: true, items });
}

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<DestinationItem>;
  const name = (body.name || "").trim();
  const region = (body.region || "").trim();
  const summary = (body.summary || "").trim();
  const image = (body.image || "").trim();

  if (!name || !region || !summary || !image) {
    return NextResponse.json(
      { ok: false, error: "Name, region, summary and image are required." },
      { status: 400 }
    );
  }

  const items = await getDestinations();
  const slug =
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || `place-${Date.now()}`;

  const newItem: DestinationItem = {
    id: items.some((d) => d.id === slug) ? `${slug}-${Date.now()}` : slug,
    name,
    region,
    summary,
    bestMonths: (body.bestMonths || "Year-round").trim(),
    image,
    routeMatch: (body.routeMatch || "Custom Sri Lanka itinerary").trim(),
  };

  items.push(newItem);
  await saveDestinations(items);
  return NextResponse.json({ ok: true, item: newItem });
}

export async function PUT(request: Request) {
  const body = (await request.json()) as Partial<DestinationItem>;
  if (!body.id) {
    return NextResponse.json({ ok: false, error: "Missing destination id." }, { status: 400 });
  }

  const items = await getDestinations();
  const idx = items.findIndex((i) => i.id === body.id);
  if (idx === -1) {
    return NextResponse.json({ ok: false, error: "Destination not found." }, { status: 404 });
  }

  items[idx] = {
    ...items[idx],
    name: body.name?.trim() || items[idx].name,
    region: body.region?.trim() || items[idx].region,
    summary: body.summary?.trim() || items[idx].summary,
    bestMonths: body.bestMonths?.trim() || items[idx].bestMonths,
    image: body.image?.trim() || items[idx].image,
    routeMatch: body.routeMatch?.trim() || items[idx].routeMatch,
  };

  await saveDestinations(items);
  return NextResponse.json({ ok: true, item: items[idx] });
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ ok: false, error: "Missing id." }, { status: 400 });
  }

  const items = await getDestinations();
  await saveDestinations(items.filter((i) => i.id !== id));
  return NextResponse.json({ ok: true });
}
