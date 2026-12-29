import Link from "next/link";
import { BedDouble, MessageCircle, ShieldCheck, Wallet } from "lucide-react";
import { ROUTES, buildWhatsAppUrl } from "@/data/tours";
import { getDestinations, getReviews } from "@/lib/store";
import { withBasePath } from "@/lib/assets";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { HeroSearchBar } from "@/components/HeroSearchBar";
import { HeroCarousel } from "@/components/HeroCarousel";
import { DestinationCards } from "@/components/DestinationCards";
import { SriLankaMap } from "@/components/SriLankaMap";
import { ReviewsSection } from "@/components/ReviewsSection";

export const dynamic = "force-dynamic";

const directWhatsApp = buildWhatsAppUrl(
  "Hello BPW Tours, I would like to plan a private tour in Sri Lanka."
);

const featuredCircuits = ROUTES.filter((r) => r.category === "circuits");

export default async function HomePage() {
  const [destinations, reviews] = await Promise.all([
    getDestinations(),
    getReviews(true),
  ]);

  return (
    <>
      <HeroCarousel>
        <SiteHeader />

        <div className="hero-content">
          <div className="container">
            <div className="hero-copy">
              <h1>Book the Best Sri Lanka Tours</h1>
              <p className="lead">
                Explore ancient rock fortresses, misty tea hills, wildlife parks, northern heritage and golden southern beaches with a dedicated private driver-guide based in Gonapola.
              </p>
            </div>
          </div>
        </div>
      </HeroCarousel>

      <HeroSearchBar />

      <main id="main">
        {/* Top Locations & Experiences */}
        <section className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <h2>Top Locations &amp; Sri Lanka Experiences</h2>
                <p>
                  Sigiriya, Ceylon tea, wildlife safaris, whale watching, gems, spices, batik, coastal seafood and Ayurvedic wellness—tailored into one private route.
                </p>
              </div>
              <Link href="/destinations" className="btn btn--compact">
                Full destination guide
              </Link>
            </div>

            <DestinationCards items={destinations} showFilters />
          </div>
        </section>

        {/* Interactive Sri Lanka Destinations Map */}
        <section className="section section--tinted">
          <div className="container">
            <div className="section-header">
              <div>
                <h2>Sri Lanka Destinations Map</h2>
                <p>
                  See where every stop sits across the island—from Sigiriya and Kandy to Nuwara Eliya, Ella, Yala, and the South Coast.
                </p>
              </div>
              <Link href="/destinations" className="btn btn--compact">
                Full destination guide
              </Link>
            </div>
            <SriLankaMap destinations={destinations} />
          </div>
        </section>

        {/* Featured Circuits */}
        <section className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <h2>Popular Sri Lanka Circuits</h2>
                <p>
                  Private air-conditioned Toyota Prius tours with flexible stops—your detailed day-by-day tour plan will be shared directly by the guide.
                </p>
              </div>
              <Link href="/tours" className="btn btn--compact">
                View all tours &amp; transfers
              </Link>
            </div>

            <div className="route-cards">
              {featuredCircuits.map((route) => (
                <article key={route.id} className="route-card">
                  <div>
                    <div className="route-card-meta">
                      <span>{route.duration}</span>
                      <span>Tour plan shared by guide</span>
                    </div>
                    <h3>{route.title}</h3>
                    <p className="route-card-stops">{route.stops}</p>
                    <p className="route-card-note">{route.note}</p>
                  </div>
                  <div>
                    <Link
                      href={`/book?route=${encodeURIComponent(route.title)}`}
                      className="btn btn--compact"
                    >
                      Request dates
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Why Travel With BPW Tours */}
        <section className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <h2>Traveling With Care, Comfort, and Trust</h2>
                <p>
                  Guided by Brian Paul Wimalasena—over 5 years of experience across Sri Lanka—in a comfortable, air-conditioned Toyota Prius.
                </p>
              </div>
              <Link href="/about" className="btn btn--compact">
                About BPW Tours
              </Link>
            </div>

            <div className="pillars-grid">
              <article className="pillar-card">
                <ShieldCheck size={28} className="pillar-icon" aria-hidden="true" />
                <h3>Safe Traveling</h3>
                <p>
                  Experienced local driving across hill-country passes, expressways and coastal roads at your family’s pace.
                </p>
              </article>

              <article className="pillar-card">
                <Wallet size={28} className="pillar-icon" aria-hidden="true" />
                <h3>Direct Local Pricing</h3>
                <p>
                  Book directly with your driver-guide for a clear written quote with zero middleman commissions.
                </p>
              </article>

              <article className="pillar-card">
                <BedDouble size={28} className="pillar-icon" aria-hidden="true" />
                <h3>Comfort Accommodation</h3>
                <p>
                  We pair your daily route with well-located guesthouses, boutique stays or family resorts.
                </p>
              </article>
            </div>

            <div className="guide-note-box guide-note-box--with-photo">
              <div className="guide-portrait-wrap">
                <img
                  src={withBasePath("/images/brian-guide.jpg")}
                  alt="Brian Paul Wimalasena, Tour Guide at BPW Tours"
                  className="guide-portrait"
                  loading="lazy"
                />
              </div>
              <div>
                <span className="dest-feature-region">Your Private Sri Lanka Tour Guide</span>
                <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "var(--text-2xl)", marginTop: "var(--space-2xs)" }}>
                  Brian Paul Wimalasena
                </h3>
                <p style={{ marginTop: "var(--space-sm)", color: "var(--color-ink-2)", maxWidth: "56ch" }}>
                  Over 5 years of experience guiding international travellers across Sri Lanka in a clean, air-conditioned Toyota Prius hybrid—based in Godigamuwa, Gonapola with direct airport pickup from CMB.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-sm)", marginTop: "var(--space-lg)" }}>
                  <Link href="/book" className="btn btn--primary btn--compact">
                    Book with Brian
                  </Link>
                  <Link href="/about" className="btn btn--compact">
                    More about BPW Tours
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Live Reviews Section */}
        <ReviewsSection reviews={reviews} />

        {/* Closing Booking CTA Band */}
        <section className="cta-band">
          <div className="container">
            <div className="cta-card">
              <div>
                <h2>Ready to plan your Sri Lanka route?</h2>
                <p>
                  Send your arrival date and rough stops for a custom written quote. No online deposit required until your itinerary is confirmed.
                </p>
              </div>
              <div className="cta-actions">
                <Link href="/book" className="btn btn--primary">
                  Request a booking
                </Link>
                <a
                  href={directWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--light"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>WhatsApp desk</span>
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
