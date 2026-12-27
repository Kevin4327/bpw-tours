import { NextResponse } from "next/server";
import { deleteBooking, getBookings } from "@/lib/store";

export async function GET() {
  const items = await getBookings();
  return NextResponse.json({ ok: true, items });
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const reference = searchParams.get("reference");
  if (!reference) {
    return NextResponse.json({ ok: false, error: "Missing booking reference." }, { status: 400 });
  }
  await deleteBooking(reference);
  return NextResponse.json({ ok: true });
}
