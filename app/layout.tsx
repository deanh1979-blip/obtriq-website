import type { Metadata } from "next";
import "./globals.css";
import "./approved.css";
import { site, canonical } from "../lib/site";
import PreviewMetrics from "./components/PreviewMetrics";
export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  title: {
    default: "Obtriq | Financial Research & Intelligence",
    template: "%s | Obtriq",
  },
  description:
    "SEC filings, company news and historical context. Connected research, ranked opportunities and accountable outcome review. Signal over noise.",
  robots: site.production
    ? { index: true, follow: true }
    : { index: false, follow: false },
  alternates: { canonical: canonical("/") },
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
      <body>{children}{!site.production && <PreviewMetrics />}</body>
    </html>
  );
}
