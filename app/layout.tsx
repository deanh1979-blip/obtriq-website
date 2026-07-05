import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Obtriq | Market Intelligence Built on Evidence",
  description:
    "Obtriq is a market discovery and research platform that captures market-moving events, tracks outcomes, and helps traders discover catalyst patterns.",
  keywords: [
    "Obtriq",
    "market intelligence",
    "SEC filings",
    "stock catalyst research",
    "stock news research",
    "retail trader research platform",
  ],
  openGraph: {
    title: "Obtriq | Market Intelligence Built on Evidence",
    description:
      "Discover market-moving events, research historical outcomes, and build evidence-based conviction.",
    url: "https://obtriq.com",
    siteName: "Obtriq",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}