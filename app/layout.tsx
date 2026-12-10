import type { Metadata } from "next";
import "./globals.css";
import "./approved.css";
import { site, canonical } from "../lib/site";
import {jsonLd,publisher} from "../lib/seo";
import AudienceMeasurement from "./components/AudienceMeasurement";
import PreviewMetrics from "./components/PreviewMetrics";
export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: {
    default: "Obtriq | Financial Research & Intelligence",
    template: "%s | Obtriq",
  },
  description:
    "Educational guides to SEC filings, company announcements, market catalysts and research methods. Explore Obtriq’s approach to financial research. Signal over noise.",
  robots: site.production
    ? { index: true, follow: true }
    : { index: false, follow: false },
  alternates: { canonical: canonical("/") },
  ...(process.env.OBTRIQ_GOOGLE_SITE_VERIFICATION && /^[A-Za-z0-9_-]{20,200}$/.test(process.env.OBTRIQ_GOOGLE_SITE_VERIFICATION) ? {verification:{google:process.env.OBTRIQ_GOOGLE_SITE_VERIFICATION}} : {}),
  openGraph: {
    title: "Obtriq — Signal over noise.",
    description:
      "Financial research and intelligence built around the event, its context and the evidence.",
    siteName: "Obtriq",
    type: "website",
    url: canonical("/"),
    images: [
      {
        url: "/social-preview.png",
        width: 1200,
        height: 630,
        alt: "Obtriq — financial research and intelligence",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Obtriq — Signal over noise.",
    images: ["/social-preview.png"],
  },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({"@context":"https://schema.org","@graph":[{...publisher,"@id":canonical("/#organization")},{"@type":"WebSite","@id":canonical("/#website"),url:canonical("/"),name:site.name,publisher:{"@id":canonical("/#organization")},inLanguage:"en-GB"}]})}}/>{children}{process.env.NEXT_PUBLIC_OBTRIQ_AUDIENCE_MEASUREMENT === "true" && process.env.OBTRIQ_AUDIENCE_MEASUREMENT_ENABLED === "true" && <AudienceMeasurement />}{!site.production && <PreviewMetrics />}</body>
    </html>
  );
}
