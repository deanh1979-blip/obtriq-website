import type { NextConfig } from "next";
const prod = process.env.OBTRIQ_RELEASE_ENV === "production";
const educationOnly = process.env.NEXT_PUBLIC_OBTRIQ_SITE_PHASE === "education";
if (prod && educationOnly) {
  const origin = new URL(process.env.NEXT_PUBLIC_SITE_URL || "");
  if (origin.protocol !== "https:" || origin.username || origin.password || origin.pathname !== "/" || origin.search || origin.hash || !["obtriq.com", "www.obtriq.com"].includes(origin.hostname) || process.env.NEXT_PUBLIC_PREVIEW_MODE) {
    throw Error("Public education release requires the genuine Obtriq HTTPS origin and no preview fixtures.");
  }
  if (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) throw Error("Education-only builds do not embed authentication credentials.");
}
let auth = "";
try {
  auth = new URL(
    process.env.NEXT_PUBLIC_SUPABASE_URL || "http://127.0.0.1:4319",
  ).origin;
} catch {}
if (
  prod && !educationOnly &&
  (!(process.env.OBTRIQ_LEGAL_NAME || process.env.OBTRIQ_LEGAL_SELLER) ||
    !process.env.OBTRIQ_LEGAL_ADDRESS ||
    process.env.OBTRIQ_IDENTITY_PUBLICATION_APPROVED !== "true" ||
    !/^[A-Za-z0-9][A-Za-z0-9._-]{0,79}$/.test(process.env.OBTRIQ_OPERATOR_IDENTITY_VERSION || "") ||
    !["sole_trader", "limited_company"].includes(process.env.OBTRIQ_OPERATOR_ENTITY || "") ||
    (process.env.OBTRIQ_OPERATOR_ENTITY === "limited_company" && !process.env.OBTRIQ_COMPANY_NUMBER) ||
    process.env.OBTRIQ_LEGAL_APPROVED !== "true" ||
    process.env.OBTRIQ_COMMERCIAL_ACCEPTED !== "true" ||
    !/^[A-Za-z0-9][A-Za-z0-9._-]{0,79}$/.test(process.env.OBTRIQ_AGREEMENT_VERSION || "") ||
    !/^[a-f0-9]{64}$/.test(process.env.OBTRIQ_AGREEMENT_SHA256 || ""))
)
  throw Error(
    "Production release gates are not satisfied: approved versioned operator identity, publication approval, approved agreement version/hash, legal approval and commercial acceptance are required.",
  );
if (prod && !educationOnly) {
  const externalHttps = (value: string | undefined) => {
    try {
      const u = new URL(value || "");
      return u.protocol === "https:" && !u.username && !u.password &&
        !["localhost", "127.0.0.1", "[::1]"].includes(u.hostname) &&
        !u.hostname.endsWith(".invalid");
    } catch { return false; }
  };
  const publicKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "";
  let privilegedPublicKey = publicKey.startsWith("sb_secret_");
  let anonymousPublicKey = /^sb_publishable_[A-Za-z0-9_-]+$/.test(publicKey);
  try {
    const role = JSON.parse(Buffer.from(publicKey.split(".")[1] || "", "base64url").toString()).role;
    privilegedPublicKey ||= role === "service_role";
    anonymousPublicKey ||= publicKey.split(".").length === 3 && role === "anon";
  } catch {}
  let downloadApproved = false;
  try {
    if (process.env.OBTRIQ_DESKTOP_DOWNLOAD_MODE === "private-storage") {
      const u = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL || "");
      const object = process.env.OBTRIQ_DESKTOP_STORAGE_PATH || "";
      downloadApproved = process.env.OBTRIQ_DESKTOP_STORAGE_RLS_QUALIFIED === "true" &&
        /^[a-z0-9][a-z0-9-]{0,62}$/.test(process.env.OBTRIQ_DESKTOP_STORAGE_BUCKET || "") && !!object &&
        object.split("/").every(part => /^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(part) && part !== "." && part !== "..") &&
        u.protocol === "https:" && !u.username && !u.password && !u.port && u.pathname === "/" && !u.search && !u.hash && /^[a-z]{20}\.supabase\.co$/.test(u.hostname);
    } else if (process.env.OBTRIQ_DESKTOP_DOWNLOAD_MODE === "public-installer") {
      const u = new URL(process.env.OBTRIQ_DESKTOP_DOWNLOAD_URL || "");
      downloadApproved = process.env.OBTRIQ_DESKTOP_PUBLIC_INSTALLER_APPROVED === "true" && externalHttps(u.href) && !u.port && !u.search && !u.hash;
    }
  } catch {}
  if (process.env.NEXT_PUBLIC_PREVIEW_MODE || privilegedPublicKey ||
      !anonymousPublicKey || /fixture|placeholder/i.test(publicKey) ||
      !externalHttps(process.env.NEXT_PUBLIC_SITE_URL) ||
      !externalHttps(process.env.NEXT_PUBLIC_SUPABASE_URL) ||
      !externalHttps(process.env.OBTRIQ_API_URL) ||
      !downloadApproved) {
    throw Error("Production requires genuine HTTPS site, authentication, billing and approved download configuration. Preview fixtures and privileged browser credentials are prohibited.");
  }
}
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
  // Dedicated build output keeps the existing development preview running.
  distDir: process.env.OBTRIQ_BUILD_DIR === ".next-public" ? ".next-public" : ".next",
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
