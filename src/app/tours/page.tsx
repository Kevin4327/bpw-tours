import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/tours";
import { withBasePath } from "@/lib/assets";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ItinerarySwitcher } from "@/components/ItinerarySwitcher";

export const metadata: Metadata = {
  title: "Sri Lanka Tours & Transfers | BPW Tours",
  description:
    "Browse private Sri Lanka multi-day circuits, day trips and Bandaranaike Airport (CMB) transfers operated from Gonapola.",
};

const directWhatsApp = buildWhatsAppUrl(
  "Hello BPW Tours, I would like a quote for a custom Sri Lanka tour."
);

export default function ToursPage() {
  return (
    <>
      <div className="page-banner">
        <div className="hero-bg" aria-hidden="true">
          <img src={withBasePath("/images/ella.jpg")} alt="" fetchPriority="high" />
          <div className="hero-scrim" />
        </div>
        <SiteHeader />
        <div className="banner-content">
          <div className="container">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>Sri Lanka Tours</span>
            </nav>
            <h1>Sri Lanka Tours &amp; Transfers</h1>
            <p className="lead">
              Every circuit, day trip and airport transfer is privately driven by Brian Paul Wimalasena in an air-conditioned Toyota Prius—your full day-by-day tour plan will be shared directly by the guide.
            </p>
          </div>
        </div>
      </div>

      <main id="main">
        <section className="section">
          <div className="container">
            <ItinerarySwitcher defaultTab="all" />
          </div>
        </section>

        <section className="cta-band">
          <div className="container">
            <div className="cta-card">
              <div>
                <h2>Want a custom day-by-day route?</h2>
                <p>
                  Tell us your flight dates, group size and the places you want to see. We will map out a comfortable private schedule.
                </p>
              </div>
              <div className="cta-actions">
                <Link
                  href="/book?route=Custom%20Sri%20Lanka%20itinerary"
                  className="btn btn--primary"
                >
                  Request custom itinerary
                </Link>
                <a
                  href={directWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--light"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
