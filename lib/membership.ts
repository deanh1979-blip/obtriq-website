// Owner-confirmed customer proposition. Provider IDs and allocation remain server-authoritative.
export const membership = {
  currency: "gbp",
  standard: { month: 2499, year: 24900 },
  founding: { month: 1999, year: 19900, limit: 100 },
  trial: { days: 14, cardRequired: false, subjectToQualification: true },
} as const;
export type MembershipInterval = "month" | "year";
export function membershipAmount(value: number) {
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", minimumFractionDigits: value % 100 ? 2 : 0 }).format(value / 100);
}
export function validMembershipInterval(value: unknown): value is MembershipInterval {
  return value === "month" || value === "year";
}
