import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/tours";
import { withBasePath } from "@/lib/assets";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BookingForm } from "@/components/BookingForm";

export const metadata: Metadata = {
  title: "Book a Sri Lanka Tour & Contact | BPW Tours",
  description:
    "Request dates for a private Sri Lanka tour or airport transfer with BPW Tours in Gonapola. Direct email and WhatsApp confirmation.",
};

const directWhatsApp = buildWhatsAppUrl(
  "Hello BPW Tours, I would like to ask about booking a private tour in Sri Lanka."
);

const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  BUSINESS.mapsQuery
)}`;

const googleMapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
  BUSINESS.mapsQuery
)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

export default function BookPage() {
  return (
    <>
      <div className="page-banner">
        <div className="hero-bg" aria-hidden="true">
          <img src={withBasePath("/images/mirissa.jpg")} alt="" fetchPriority="high" />
          <div className="hero-scrim" />
        </div>
        <SiteHeader />
        <div className="banner-content">
          <div className="container">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>Book &amp; Contact</span>
            </nav>
            <h1>Book Your Sri Lanka Dates</h1>
            <p className="lead">
              Send your arrival date and rough route for a written quote. No payment is taken online until your itinerary is confirmed.
            </p>
          </div>
        </div>
      </div>

      <main id="main">
        <section className="section">
          <div className="container booking-grid">
            <div className="contact-card">
              <div>
                <h2>Direct Local Desk</h2>
                <p style={{ marginTop: "var(--space-xs)", color: "var(--color-ink-2)" }}>
                  Reach us in Gonapola by phone, WhatsApp or email for fast itinerary advice.
                </p>
              </div>

              <dl className="contact-list">
                <div className="contact-item">
                  <MapPin size={18} className="contact-item-icon" aria-hidden="true" />
                  <div>
                    <dt>Office address</dt>
                    <dd>
                      {BUSINESS.address}{" "}
                      <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer">
                        Open in Maps
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="contact-item">
                  <Phone size={18} className="contact-item-icon" aria-hidden="true" />
                  <div>
                    <dt>Phone and WhatsApp</dt>
                    <dd>
                      <a href={BUSINESS.phonePrimaryHref}>{BUSINESS.phonePrimary}</a>
                      <br />
                      <a href={BUSINESS.phoneSecondaryHref}>{BUSINESS.phoneSecondary}</a>
                      <br />
                      <a href={BUSINESS.phoneTertiaryHref}>{BUSINESS.phoneTertiary}</a>
                    </dd>
                  </div>
                </div>

                <div className="contact-item">
                  <Mail size={18} className="contact-item-icon" aria-hidden="true" />
                  <div>
                    <dt>Email address</dt>
                    <dd>
                      <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
                      <br />
                      <a href={`mailto:${BUSINESS.emailSecondary}`}>{BUSINESS.emailSecondary}</a>
                    </dd>
                  </div>
                </div>
              </dl>

              <div>
                <a
                  href={directWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>

              <div className="contact-map-frame">
                <iframe
                  title="BPW Tours location in Godigamuwa, Gonapola, Sri Lanka"
                  src={googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>

            <Suspense fallback={<div className="booking-form">Loading booking form…</div>}>
              <BookingForm />
            </Suspense>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
