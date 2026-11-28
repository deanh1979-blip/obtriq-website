import type { NextConfig } from "next";
const prod = process.env.OBTRIQ_RELEASE_ENV === "production";
let auth = "";
try {
  auth = new URL(
    process.env.NEXT_PUBLIC_SUPABASE_URL || "http://127.0.0.1:4319",
  ).origin;
} catch {}
if (
  prod &&
  (!process.env.OBTRIQ_LEGAL_SELLER ||
    !process.env.OBTRIQ_LEGAL_ADDRESS ||
    process.env.OBTRIQ_LEGAL_APPROVED !== "true" ||
    process.env.OBTRIQ_COMMERCIAL_ACCEPTED !== "true")
)
  throw Error(
    "Production release gates are not satisfied: legal identity, legal approval and commercial acceptance are required.",
  );
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'" + (!prod ? " 'unsafe-eval'" : ""),
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src 'self' ${auth} ${!prod ? "ws://127.0.0.1:4320 ws://localhost:4320" : ""}`,
  "object-src 'none'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self' https://checkout.stripe.com",
  ...(prod ? ["upgrade-insecure-requests"] : []),
].join("; ");
const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
          { key: "Content-Security-Policy", value: csp },
          ...(!prod
            ? [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }]
            : []),
          ...(prod
            ? [{ key: "Strict-Transport-Security", value: "max-age=31536000" }]
            : []),
        ],
      },
      {
        source: "/api/:path*",
        headers: [{ key: "Cache-Control", value: "no-store" }],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/features", destination: "/platform", permanent: true },
      { source: "/membership", destination: "/pricing", permanent: true },
      { source: "/refunds", destination: "/cancellation", permanent: true },
      { source: "/cookie-policy", destination: "/cookies", permanent: true },
      { source: "/subscription", destination: "/account", permanent: false },
    ];
  },
};
export default config;
