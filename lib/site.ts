const entityType = process.env.OBTRIQ_OPERATOR_ENTITY === "limited_company" ? "limited_company" : "sole_trader";
const legalName = process.env.OBTRIQ_LEGAL_NAME || process.env.OBTRIQ_LEGAL_SELLER || "";
const tradingName = process.env.OBTRIQ_TRADING_NAME || "Obtriq";
export const site = {
  name: "Obtriq",
  tagline: "Signal over noise.",
  support: process.env.OBTRIQ_SUPPORT_EMAIL || "support@obtriq.com",
  origin: process.env.NEXT_PUBLIC_SITE_URL || "https://www.obtriq.com",
  production: process.env.OBTRIQ_RELEASE_ENV === "production",
  educationOnly: process.env.NEXT_PUBLIC_OBTRIQ_SITE_PHASE === "education",
  seller: legalName,
  address: process.env.OBTRIQ_LEGAL_ADDRESS || "",
  registration: process.env.OBTRIQ_COMPANY_NUMBER || "",
  privacyContact: process.env.OBTRIQ_PRIVACY_EMAIL || "privacy@obtriq.com",
  operator: {
    entityType,
    legalName,
    tradingName,
    identityVersion: process.env.OBTRIQ_OPERATOR_IDENTITY_VERSION || "unpublished",
    publicationApproved: process.env.OBTRIQ_IDENTITY_PUBLICATION_APPROVED === "true",
    vatNumber: process.env.OBTRIQ_VAT_NUMBER || "",
  },
};
export function canonical(path = "") {
  return `${site.origin.replace(/\/$/, "")}${path}`;
}
