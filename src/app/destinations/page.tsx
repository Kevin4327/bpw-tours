import type { Metadata } from "next";
import Link from "next/link";
import { getDestinations } from "@/lib/store";
import { withBasePath } from "@/lib/assets";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SriLankaMap } from "@/components/SriLankaMap";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sri Lanka Destinations | BPW Tours",
  description:
    "Explore Sigiriya Lion Rock, Nine Arches Bridge in Ella, Temple of the Tooth in Kandy, and Mirissa Beach with private driver-guided tours.",
};

export default async function DestinationsPage() {
  const destinations = await getDestinations();

  return (
    <>
      <div className="page-banner">
        <div className="hero-bg" aria-hidden="true">
          <img src={withBasePath("/images/sigiriya.jpg")} alt="" fetchPriority="high" />
          <div className="hero-scrim" />
        </div>
        <SiteHeader />
        <div className="banner-content">
          <div className="container">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>Destinations</span>
            </nav>
            <h1>Sri Lanka Destinations</h1>
            <p className="lead">
              Ancient cultural citadels, emerald hill-country tea trails and calm Indian Ocean bays linked by private road transfers.
            </p>
          </div>
        </div>
      </div>

      <main id="main">
        <section className="section section--tinted">
          <div className="container">
            <div className="section-header">
              <div>
                <h2>Explore Sri Lanka by Map</h2>
                <p>
                  Click any olive-gold pin to preview the destination or tap a stop in the list to fly straight there.
                </p>
              </div>
            </div>
            <SriLankaMap destinations={destinations} />
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="dest-feature-list">
              {destinations.map((dest, idx) => (
                <article
                  key={dest.id}
                  id={dest.id}
                  className={`dest-feature${idx % 2 === 1 ? " dest-feature--reverse" : ""}`}
                >
                  <div className="dest-feature-media">
                    <img src={withBasePath(dest.image)} alt={`${dest.name}, ${dest.region}`} />
                  </div>

                  <div className="dest-feature-body">
                    <span className="dest-feature-region">{dest.region}</span>
                    <h2>{dest.name}</h2>
                    <p>{dest.summary}</p>

                    <div className="dest-feature-meta">
                      <span>
                        Best months: <strong>{dest.bestMonths}</strong>
                      </span>
                      <span>
                        Suggested tour: <strong>{dest.routeMatch}</strong>
                      </span>
                    </div>

                    <div className="dest-feature-actions">
                      <Link
                        href={`/book?route=${encodeURIComponent(dest.routeMatch)}`}
                        className="btn btn--primary"
                      >
                        Plan a trip here
                      </Link>
                      <Link href="/tours" className="btn">
                        See matching routes
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
