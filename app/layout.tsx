import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://obtriq.com"),
  title: { default: "Obtriq — Signal over noise.", template: "%s | Obtriq" },
  description:
    "Source-led market research. Explore SEC filings, company news, catalyst context and the Obtriq research platform.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Obtriq — Signal over noise.",
    description: "Source-led market research with clear evidence limits.",
    siteName: "Obtriq",
    type: "website",
  },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
