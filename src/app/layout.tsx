import type { Metadata, Viewport } from "next";
import { Gloock, Manrope } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import { business } from "@/data/venueData";

const gloock = Gloock({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-gloock",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://wrickeventandgarden.com";
const title = "Wrick Event and Garden | Wedding Venue & Event Rentals in Winneba";
const description =
  "Outdoor garden venue in Winneba, Central Region, Ghana for weddings, receptions, corporate events, parties and funeral refreshments. Event decoration plus chair, table, linen, underplate and chafing dish rentals. Open 24 hours.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Wrick Event and Garden",
    "Wrick Events and Garden",
    "wedding venue Winneba",
    "garden wedding Ghana",
    "event space Central Region",
    "chair and table rentals Winneba",
    "event decoration Winneba",
    "funeral refreshment venue Winneba",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GH",
    url: siteUrl,
    siteName: business.name,
    title,
    description,
    images: [
      {
        url: "/images/ceremony-aisle.jpg",
        width: 720,
        height: 538,
        alt: "Garden wedding ceremony set up at Wrick Event and Garden",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/ceremony-aisle.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f5f6f2",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "EventVenue",
  "@id": `${siteUrl}/#venue`,
  name: business.name,
  alternateName: business.alternateName,
  description,
  url: siteUrl,
  image: [`${siteUrl}/images/ceremony-aisle.jpg`, `${siteUrl}/images/reception-red.jpg`],
  telephone: business.phones.primary.tel,
  address: {
    "@type": "PostalAddress",
    streetAddress: business.street,
    addressLocality: business.city,
    addressRegion: business.region,
    addressCountry: business.countryCode,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: business.coordinates.lat,
    longitude: business.coordinates.lng,
  },
  hasMap: business.googleProfileUrl,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  ],
  amenityFeature: [
    "Wheelchair-accessible entrance",
    "Wheelchair-accessible parking lot",
    "Wheelchair-accessible restroom",
    "Restrooms",
  ].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
  contactPoint: [business.phones.primary, ...business.phones.secondary].map((p) => ({
    "@type": "ContactPoint",
    telephone: p.tel,
    contactType: "reservations",
    areaServed: "GH",
  })),
  sameAs: [business.googleProfileUrl],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GH" className={`${gloock.variable} ${manrope.variable}`}>
      <body className="min-h-dvh">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
