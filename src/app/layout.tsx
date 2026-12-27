import type { Metadata } from "next";
import { BUSINESS } from "@/data/tours";
import "./globals.css";

export const metadata: Metadata = {
  title: "BPW Tours: Private Sri Lanka Tours and Chauffeur Guide",
  description:
    "Explore Sri Lanka with private tailored itineraries, day trips and airport transfers operated from Gonapola. Request dates directly online or on WhatsApp.",
  metadataBase: new URL(BUSINESS.domain),
  openGraph: {
    title: "BPW Tours: Private Sri Lanka Tours and Chauffeur Guide",
    description:
      "Tailored Sri Lanka cultural circuits, hill country drives, coastal stays and airport transfers with direct local booking.",
    url: BUSINESS.domain,
    siteName: BUSINESS.name,
    locale: "en_US",
    type: "website",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: BUSINESS.name,
  url: BUSINESS.domain,
  telephone: BUSINESS.phonePrimary,
  email: BUSINESS.email,
  founder: {
    "@type": "Person",
    name: BUSINESS.guideName,
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.streetAddress,
    addressLocality: BUSINESS.locality,
    addressRegion: BUSINESS.region,
    addressCountry: BUSINESS.country,
  },
  areaServed: {
    "@type": "Country",
    name: "Sri Lanka",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: BUSINESS.phonePrimary,
      contactType: "reservations",
      availableLanguage: ["English"],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;600&family=Playfair+Display:ital,wght@0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
