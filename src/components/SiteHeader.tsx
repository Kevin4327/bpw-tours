"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { BUSINESS } from "@/data/tours";
import { withBasePath } from "@/lib/assets";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/destinations", label: "Destinations" },
  { href: "/tours", label: "Tours" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/book", label: "Contact" },
];

export function BrandMark({ variant = "header" }: { variant?: "header" | "footer" }) {
  return (
    <img
      src={withBasePath("/images/bpw-logo.png")}
      alt="BPW Tours"
      className={variant === "footer" ? "brand-logo brand-logo--footer" : "brand-logo"}
    />
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container nav-bar">
        <Link href="/" className="brand-link" aria-label="BPW Tours home">
          <BrandMark variant="header" />
        </Link>

        <nav aria-label="Primary">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => {
              const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={isActive ? "is-active" : undefined}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="nav-actions">
          <a
            href={BUSINESS.phonePrimaryHref}
            className="nav-phone-circle"
            aria-label={`Call ${BUSINESS.phonePrimary}`}
          >
            <Phone size={18} aria-hidden="true" />
          </a>
          <Link href="/book" className="nav-book-pill">
            Book a tour
          </Link>
          <button
            type="button"
            className="nav-menu-btn"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-nav-drawer">
          <div className="container">
            <ul className="mobile-nav-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={() => setMenuOpen(false)}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/book" className="btn btn--primary" onClick={() => setMenuOpen(false)}>
                  Book a tour
                </Link>
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
