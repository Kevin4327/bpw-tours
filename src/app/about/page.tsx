import type { Metadata } from "next";
import Link from "next/link";
import { BedDouble, ShieldCheck, Wallet } from "lucide-react";
import { BUSINESS, FAQS } from "@/data/tours";
import { getReviews } from "@/lib/store";
import { withBasePath } from "@/lib/assets";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ReviewsSection } from "@/components/ReviewsSection";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About BPW Tours & Sri Lanka Travel FAQ",
  description:
    "Learn about BPW Tours in Gonapola, our family-oriented Sri Lanka driving philosophy, ethical wildlife stance, guest reviews, and answers to common planning questions.",
};

export default async function AboutPage() {
  const reviews = await getReviews(true);

  return (
    <>
      <div className="page-banner">
        <div className="hero-bg" aria-hidden="true">
          <img src={withBasePath("/images/kandy.jpg")} alt="" fetchPriority="high" />
          <div className="hero-scrim" />
        </div>
        <SiteHeader />
        <div className="banner-content">
          <div className="container">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>About Us</span>
            </nav>
            <h1>Traveling With Care, Comfort, and Trust</h1>
            <p className="lead">
              A personal, family-oriented Sri Lanka private tour service operating directly from Gonapola.
            </p>
          </div>
        </div>
      </div>

      <main id="main">
        <section className="section">
          <div className="container">
            <div className="pillars-grid">
              <article className="pillar-card">
                <ShieldCheck size={28} className="pillar-icon" aria-hidden="true" />
                <h3>Safe Traveling</h3>
                <p>
                  Calm, experienced local driving across mountain roads, expressways and coastal towns with unhurried rest stops.
                </p>
              </article>

              <article className="pillar-card">
                <Wallet size={28} className="pillar-icon" aria-hidden="true" />
                <h3>Direct Local Pricing</h3>
                <p>
                  Transparent written quotes direct from your driver-guide with no agency markups or hidden charges.
                </p>
              </article>

              <article className="pillar-card">
                <BedDouble size={28} className="pillar-icon" aria-hidden="true" />
                <h3>Comfort Accommodation</h3>
                <p>
                  Guidance on well-located boutique hotels, family guesthouses and coastal stays that match your route.
                </p>
              </article>
            </div>

            <div className="guide-note-box guide-note-box--with-photo">
              <div className="guide-portrait-wrap">
                <img
                  src={withBasePath("/images/brian-guide.jpg")}
                  alt={BUSINESS.guideName}
                  className="guide-portrait"
                />
              </div>

              <div>
                <h2>Meet Your Guide: {BUSINESS.guideName}</h2>
                <p style={{ marginTop: "var(--space-sm)", color: "var(--color-ink-2)" }}>
                  Led by {BUSINESS.guideName}, who brings over 5 years of hands-on experience in Sri Lanka’s tourism industry. Every private tour is driven in a well-maintained, air-conditioned Toyota Prius—combining quiet highway comfort, smooth hill-country handling and flexible door-to-door service from Bandaranaike International Airport (CMB) to your final stay.
                </p>

                <dl className="guide-facts" style={{ marginTop: "var(--space-lg)" }}>
                  <div className="guide-fact">
                    <dt>Tour guide &amp; founder</dt>
                    <dd>{BUSINESS.guideName}</dd>
                  </div>
                  <div className="guide-fact">
                    <dt>Experience</dt>
                    <dd>Over 5 years in Sri Lanka tourism</dd>
                  </div>
                  <div className="guide-fact">
                    <dt>Tour vehicle</dt>
                    <dd>{BUSINESS.vehicle}</dd>
                  </div>
                  <div className="guide-fact">
                    <dt>Operating base</dt>
                    <dd>{BUSINESS.address}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        <ReviewsSection reviews={reviews} />

        <section id="faq" className="section">
          <div className="container faq-layout">
            <div>
              <h2>Sri Lanka Planning FAQ</h2>
              <p style={{ marginTop: "var(--space-sm)", color: "var(--color-ink-2)" }}>
                Practical answers before you lock in flights or hotel nights.
              </p>
              <div style={{ marginTop: "var(--space-lg)" }}>
                <Link href="/book" className="btn btn--primary">
                  Ask us a question
                </Link>
              </div>
            </div>

            <div className="faq-list">
              {FAQS.map((item, idx) => (
                <details key={item.question} className="faq-item" open={idx === 0}>
                  <summary>{item.question}</summary>
                  <p className="faq-answer">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
