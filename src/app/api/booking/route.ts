import { NextResponse } from "next/server";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { BUSINESS, buildWhatsAppUrl } from "@/data/tours";

interface BookingPayload {
  name?: string;
  email?: string;
  phone?: string;
  arrivalDate?: string;
  guests?: string;
  route?: string;
  pickupLocation?: string;
  notes?: string;
}

function clean(value: unknown, maxLen = 300): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export async function POST(request: Request) {
  let body: BookingPayload;
  try {
    body = (await request.json()) as BookingPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not read your booking request. Please try again." },
      { status: 400 }
    );
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 160);
  const phone = clean(body.phone, 40);
  const arrivalDate = clean(body.arrivalDate, 20);
  const guests = clean(body.guests, 20);
  const route = clean(body.route, 160) || "Custom Sri Lanka itinerary";
  const pickupLocation = clean(body.pickupLocation, 160);
  const notes = clean(body.notes, 1000);

  if (!name) {
    return NextResponse.json(
      { ok: false, field: "name", error: "Enter your name so we know who to address the quote to." },
      { status: 400 }
    );
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, field: "email", error: "That email address looks incomplete. Write it as name@example.com." },
      { status: 400 }
    );
  }

  if (!arrivalDate) {
    return NextResponse.json(
      { ok: false, field: "arrivalDate", error: "Choose an arrival or tour start date." },
      { status: 400 }
    );
  }

  const datePart = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  const randPart = Math.random().toString(36).slice(2, 6).toUpperCase();
  const reference = `BPW-${datePart}-${randPart}`;

  const record = {
    reference,
    createdAt: new Date().toISOString(),
    name,
    email,
    phone,
    arrivalDate,
    guests: guests || "2",
    route,
    pickupLocation: pickupLocation || "Bandaranaike International Airport (CMB)",
    notes,
  };

  // Persist booking locally when filesystem is writable (e.g. VPS or local dev)
  try {
    const dataDir = path.join(process.cwd(), "data");
    await mkdir(dataDir, { recursive: true });
    await appendFile(path.join(dataDir, "bookings.jsonl"), JSON.stringify(record) + "\n", "utf8");
  } catch {
    // Serverless environments with read-only filesystems skip local file append
  }

  // Optional email dispatch via Resend when configured in production
  let emailDispatched = false;
  const resendKey = process.env.RESEND_API_KEY;
  const notifyTo = process.env.BOOKING_NOTIFY_EMAIL
    ? process.env.BOOKING_NOTIFY_EMAIL.split(",").map((e) => e.trim()).filter(Boolean)
    : [BUSINESS.email, BUSINESS.emailSecondary];
  const notifyFrom = process.env.BOOKING_FROM_EMAIL || "BPW Tours Bookings <bookings@bpwtours.com>";

  if (resendKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: notifyFrom,
          to: notifyTo,
          reply_to: email,
          subject: `New booking request ${reference}: ${route}`,
          text: [
            `Reference: ${reference}`,
            `Route: ${route}`,
            `Arrival date: ${arrivalDate}`,
            `Travellers: ${record.guests}`,
            `Pickup: ${record.pickupLocation}`,
            `Name: ${name}`,
            `Email: ${email}`,
            `Phone / WhatsApp: ${phone || "Not provided"}`,
            `Notes: ${notes || "None"}`,
          ].join("\n"),
        }),
      });
      emailDispatched = res.ok;
    } catch {
      emailDispatched = false;
    }
  }

  const whatsappSummary = [
    `Hello BPW Tours, I just submitted booking request ${reference}.`,
    `Route: ${route}`,
    `Start date: ${arrivalDate}`,
    `Travellers: ${record.guests}`,
    `Pickup: ${record.pickupLocation}`,
    `Name: ${name}`,
    notes ? `Notes: ${notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return NextResponse.json({
    ok: true,
    reference,
    emailDispatched,
    whatsappUrl: buildWhatsAppUrl(whatsappSummary),
  });
}
