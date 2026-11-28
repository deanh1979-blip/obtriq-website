export const site = {
  name: "Obtriq",
  tagline: "Signal over noise.",
  support: "hello@obtriq.com",
  origin: process.env.NEXT_PUBLIC_SITE_URL || "https://www.obtriq.com",
  production: process.env.OBTRIQ_RELEASE_ENV === "production",
  seller: process.env.OBTRIQ_LEGAL_SELLER || "",
  address: process.env.OBTRIQ_LEGAL_ADDRESS || "",
  registration: process.env.OBTRIQ_COMPANY_NUMBER || "",
  privacyContact: process.env.OBTRIQ_PRIVACY_EMAIL || "hello@obtriq.com",
};
export function canonical(path = "") {
  return `${site.origin.replace(/\/$/, "")}${path}`;
}
