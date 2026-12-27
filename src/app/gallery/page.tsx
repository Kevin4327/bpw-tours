import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/tours";
import { getGallery, getVideos } from "@/lib/store";
import { withBasePath } from "@/lib/assets";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GalleryGrid } from "@/components/GalleryGrid";
import { VideoMomentsGrid } from "@/components/VideoMomentsGrid";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sri Lanka Photo & Video Gallery | BPW Tours",
  description:
    "Browse real tour photos and short video moments from across Sri Lanka with Brian Paul Wimalasena: Yala safaris, Sigiriya, Ella, Kandy, Pinnawala, and Mirissa.",
};

const directWhatsApp = buildWhatsAppUrl(
  "Hello BPW Tours, I saw your Sri Lanka gallery and would like to plan a tour."
);

export default async function GalleryPage() {
  const [items, videos] = await Promise.all([getGallery(), getVideos()]);

  return (
    <>
      <div className="page-banner">
        <div className="hero-bg" aria-hidden="true">
          <img src={withBasePath("/images/nuwara-eliya-tea.jpg")} alt="" fetchPriority="high" />
          <div className="hero-scrim" />
        </div>
        <SiteHeader />
        <div className="banner-content">
          <div className="container">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>Gallery</span>
            </nav>
            <h1>Sri Lanka in Frames</h1>
            <p className="lead">
              Real guest photos and short video moments from our private driving routes across Sri Lanka.
            </p>
          </div>
        </div>
      </div>

      <main id="main">
        {videos.length > 0 && (
          <section id="videos" className="section section--tinted">
            <div className="container">
              <div className="section-header">
                <div>
                  <h2>Video Moments from the Road</h2>
                  <p>
                    Tap any clip to stream in full screen—videos only load when you press play so the page stays fast.
                  </p>
                </div>
              </div>
              <VideoMomentsGrid videos={videos} />
            </div>
          </section>
        )}

        <section className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <h2>Tour Photo Gallery</h2>
                <p>
                  Filter by category or tap any photo to open full screen.
                </p>
              </div>
            </div>
            <GalleryGrid items={items} />
          </div>
        </section>

        <section className="cta-band">
          <div className="container">
            <div className="cta-card">
              <div>
                <h2>Want to see these places in person?</h2>
                <p>
                  Share your travel dates and we will build a relaxed private itinerary linking the stops that catch your eye.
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
