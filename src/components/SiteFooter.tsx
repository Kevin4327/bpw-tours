import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/tours";
import { BrandMark } from "@/components/SiteHeader";

const directWhatsApp = buildWhatsAppUrl(
  "Hello BPW Tours, I would like to ask about a private tour in Sri Lanka."
);

export function SiteFooter() {
  return (
    <>
      <a
        href={directWhatsApp}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-fab"
        aria-label="Chat with BPW Tours on WhatsApp"
      >
        <MessageCircle size={26} aria-hidden="true" />
      </a>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <Link href="/" className="brand-link" aria-label="BPW Tours home">
                <BrandMark variant="footer" />
              </Link>
              <p className="footer-tagline">
                Private Sri Lanka tours, day trips and airport transfers operated from Gonapola with direct local booking.
              </p>
            </div>

            <ul className="footer-nav">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/destinations">Destinations</Link>
              </li>
              <li>
                <Link href="/tours">Tours</Link>
              </li>
              <li>
                <Link href="/gallery">Gallery</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/book">Book Now</Link>
              </li>
              {process.env.STATIC_EXPORT !== "true" && (
                <li>
                  <Link href="/admin">Admin</Link>
                </li>
              )}
            </ul>
          </div>

          <div className="footer-bottom">
            <span>{BUSINESS.address}</span>
            <span className="footer-contact-links">
              <a href={BUSINESS.phonePrimaryHref}>{BUSINESS.phonePrimary}</a>
              <a href={BUSINESS.phoneSecondaryHref}>{BUSINESS.phoneSecondary}</a>
              <a href={BUSINESS.phoneTertiaryHref}>{BUSINESS.phoneTertiary}</a>
              <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
              <a href={`mailto:${BUSINESS.emailSecondary}`}>{BUSINESS.emailSecondary}</a>
            </span>
          </div>

          <div className="footer-credit">
            <span>© {new Date().getFullYear()} {BUSINESS.name}</span>
            <span>Crafted by Studio Nexa</span>
          </div>
        </div>
      </footer>
    </>
  );
}
