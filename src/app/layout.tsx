import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { business } from "@/lib/business";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: {
    default: `${business.name} | Vinyl Siding, Gutters & Windows in Shelbyville, TN`,
    template: `%s | ${business.name}`,
  },
  description:
    "Family-owned home improvement contractor in Shelbyville, TN since 2003. Vinyl siding, seamless gutters, and replacement windows installed by local pros.",
  keywords: [
    "vinyl siding Shelbyville TN",
    "gutters Shelbyville TN",
    "replacement windows Shelbyville TN",
    "seamless gutters",
    "home improvement Shelbyville",
  ],
  openGraph: {
    title: `${business.name} | Shelbyville, TN`,
    description:
      "Vinyl siding, seamless gutters, and replacement windows installed by Shelbyville's trusted home improvement professionals since 2003.",
    url: business.siteUrl,
    siteName: business.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${business.name} | Shelbyville, TN`,
    description:
      "Vinyl siding, seamless gutters, and replacement windows installed by Shelbyville's trusted home improvement professionals since 2003.",
  },
  alternates: {
    canonical: "/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: business.legalName,
  image: `${business.siteUrl}/images/logo.jpg`,
  telephone: business.phone,
  email: business.email,
  url: business.siteUrl,
  areaServed: business.serviceArea,
  address: {
    "@type": "PostalAddress",
    streetAddress: business.streetAddress,
    addressLocality: business.city,
    addressRegion: business.state,
    postalCode: business.zip,
    addressCountry: "US",
  },
  openingHoursSpecification: business.hoursSchema.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.dayOfWeek,
    opens: h.opens,
    closes: h.closes,
  })),
  sameAs: [business.facebook, business.googleReviews],
  foundingDate: String(business.foundedYear),
  priceRange: "$$",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
