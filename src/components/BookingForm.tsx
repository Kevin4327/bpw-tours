"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { BUSINESS, ROUTES, buildWhatsAppUrl } from "@/data/tours";

interface BookingResult {
  reference: string;
  whatsappUrl: string;
  mailtoUrl: string;
  emailDispatched: boolean;
}

export function BookingForm() {
  const searchParams = useSearchParams();
  const [route, setRoute] = useState<string>(ROUTES[0].title);
  const [arrivalDate, setArrivalDate] = useState<string>("");
  const [guests, setGuests] = useState<string>("2");
  const [pickupLocation, setPickupLocation] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const [submitting, setSubmitting] = useState(false);
  const [errorField, setErrorField] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [result, setResult] = useState<BookingResult | null>(null);

  useEffect(() => {
    const qRoute = searchParams.get("route");
    const qDate = searchParams.get("date");
    const qGuests = searchParams.get("guests");
    if (
      qRoute &&
      (ROUTES.some((r) => r.title === qRoute) || qRoute === "Custom Sri Lanka itinerary")
    ) {
      setRoute(qRoute);
    }
    if (qDate) setArrivalDate(qDate);
    if (qGuests) setGuests(qGuests);
  }, [searchParams]);

  function buildMailtoUrl(reference: string, summary: string): string {
    const recipients = `${BUSINESS.email},${BUSINESS.emailSecondary}`;
    const subject = `BPW Tours Booking Inquiry ${reference}: ${route}`;
    return `mailto:${recipients}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary)}`;
  }

  function buildClientFallback(): BookingResult {
    const datePart = new Date().toISOString().slice(0, 10).replaceAll("-", "");
    const randPart = Math.random().toString(36).slice(2, 6).toUpperCase();
    const reference = `BPW-${datePart}-${randPart}`;
    const summary = [
      `Hello BPW Tours, I would like to request booking ${reference}.`,
      `Route: ${route}`,
      `Start date: ${arrivalDate}`,
      `Travellers: ${guests}`,
      `Pickup: ${pickupLocation || "Bandaranaike International Airport (CMB)"}`,
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : "",
      notes ? `Notes: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    return {
      reference,
      whatsappUrl: buildWhatsAppUrl(summary),
      mailtoUrl: buildMailtoUrl(reference, summary),
      emailDispatched: false,
    };
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErrorField(null);
    setErrorMessage("");

    if (!name.trim()) {
      setErrorField("name");
      setErrorMessage("Enter your name so we know who to address the quote to.");
      document.getElementById("booking-name")?.focus();
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorField("email");
      setErrorMessage("That email address looks incomplete. Write it as name@example.com.");
      document.getElementById("booking-email")?.focus();
      return;
    }
    if (!arrivalDate.trim()) {
      setErrorField("arrivalDate");
      setErrorMessage("Choose an arrival or tour start date.");
      document.getElementById("booking-arrivalDate")?.focus();
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          route,
          arrivalDate,
          guests,
          pickupLocation,
          name,
          email,
          phone,
          notes,
        }),
      });

      if (!response.ok) {
        if (response.status === 404 || response.status === 405) {
          // Static hosting (GitHub Pages / static cPanel): prepare instant WhatsApp booking summary
          setResult(buildClientFallback());
          return;
        }
        const data = await response.json();
        setErrorField(data.field || null);
        setErrorMessage(data.error || "That request did not go through. Try again in a minute.");
        return;
      }

      const data = await response.json();
      const summaryText = `Reference: ${data.reference}\nRoute: ${route}\nStart date: ${arrivalDate}\nTravellers: ${guests}\nPickup: ${pickupLocation || "CMB Airport"}\nName: ${name}\nEmail: ${email}${phone ? `\nPhone: ${phone}` : ""}${notes ? `\nNotes: ${notes}` : ""}`;
      setResult({
        reference: data.reference,
        whatsappUrl: data.whatsappUrl,
        mailtoUrl: buildMailtoUrl(data.reference, summaryText),
        emailDispatched: Boolean(data.emailDispatched),
      });
    } catch {
      setResult(buildClientFallback());
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        <div className="field field--full">
          <label htmlFor="booking-route">Preferred itinerary</label>
          <select
            id="booking-route"
            name="route"
            value={route}
            onChange={(e) => setRoute(e.target.value)}
          >
            {ROUTES.map((item) => (
              <option key={item.id} value={item.title}>
                {item.title} ({item.duration})
              </option>
            ))}
            <option value="Custom Sri Lanka itinerary">Custom Sri Lanka itinerary</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="booking-arrivalDate">Arrival or start date</label>
          <input
            id="booking-arrivalDate"
            name="arrivalDate"
            type="date"
            required
            value={arrivalDate}
            onChange={(e) => setArrivalDate(e.target.value)}
            aria-invalid={errorField === "arrivalDate" ? "true" : undefined}
          />
        </div>

        <div className="field">
          <label htmlFor="booking-guests">Travellers</label>
          <select
            id="booking-guests"
            name="guests"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
          >
            <option value="1">1 traveller</option>
            <option value="2">2 travellers</option>
            <option value="3">3 travellers</option>
            <option value="4">4 travellers</option>
            <option value="5 to 8">5 to 8 travellers</option>
            <option value="9+">9 or more travellers</option>
          </select>
        </div>

        <div className="field field--full">
          <label htmlFor="booking-pickupLocation">Pickup airport or hotel</label>
          <input
            id="booking-pickupLocation"
            name="pickupLocation"
            type="text"
            placeholder="CMB Airport or hotel name"
            value={pickupLocation}
            onChange={(e) => setPickupLocation(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="booking-name">Your name</label>
          <input
            id="booking-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={errorField === "name" ? "true" : undefined}
          />
        </div>

        <div className="field">
          <label htmlFor="booking-email">Email address</label>
          <input
            id="booking-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={errorField === "email" ? "true" : undefined}
          />
        </div>

        <div className="field field--full">
          <label htmlFor="booking-phone">WhatsApp or phone number (optional)</label>
          <input
            id="booking-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+44 7700 900000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <div className="field field--full">
          <label htmlFor="booking-notes">Stops, hotel tier or pace notes</label>
          <textarea
            id="booking-notes"
            name="notes"
            placeholder="Tell us if you are travelling with children, want wildlife parks, or already booked hotels."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>
      </div>

      <div className="form-actions">
        <button
          type="submit"
          className="btn btn--primary"
          disabled={submitting}
          aria-busy={submitting}
        >
          {submitting ? "Preparing request…" : "Send booking request"}
        </button>
      </div>

      <p
        className={`form-status${errorMessage ? " form-status--error" : ""}`}
        aria-live="polite"
      >
        {errorMessage}
      </p>

      {result && (
        <div className="form-confirm" role="status">
          <p>
            Request prepared under reference <strong>{result.reference}</strong>.
            {result.emailDispatched
              ? " We received your email copy and will reply with a written quote."
              : " Tap below to send your full trip summary straight to Brian’s WhatsApp desk for fastest confirmation."}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-xs)" }}>
            <a
              href={result.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary btn--compact"
            >
              Send summary on WhatsApp
            </a>
            <a href={result.mailtoUrl} className="btn btn--compact">
              Send via Email (both addresses)
            </a>
          </div>
        </div>
      )}
    </form>
  );
}
