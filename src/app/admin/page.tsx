import type { Metadata } from "next";
import Link from "next/link";
import { getBookings, getDestinations, getGallery, getReviews, getVideos } from "@/lib/store";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AdminDashboard } from "@/components/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Local Admin Desk | BPW Tours",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const [gallery, destinations, reviews, bookings, videos] = await Promise.all([
    getGallery(),
    getDestinations(),
    getReviews(false),
    getBookings(),
    getVideos(),
  ]);

  return (
    <>
      <div className="page-banner" style={{ minHeight: "240px" }}>
        <div className="hero-bg" aria-hidden="true">
          <img src="/images/hero.jpg" alt="" />
          <div className="hero-scrim" />
        </div>
        <SiteHeader />
        <div className="banner-content">
          <div className="container">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span>Local Admin</span>
            </nav>
            <h1>BPW Tours Local Backend</h1>
            <p className="lead">
              Upload, edit or delete gallery photos, add places to visit, approve reviews and view bookings.
            </p>
          </div>
        </div>
      </div>

      <main id="main">
        <section className="section">
          <div className="container">
            <AdminDashboard
              initialGallery={gallery}
              initialDestinations={destinations}
              initialReviews={reviews}
              initialBookings={bookings}
              initialVideos={videos}
            />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
