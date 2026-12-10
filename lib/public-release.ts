// The public educational website can ship independently of commercial activation.
export const educationOnly = process.env.NEXT_PUBLIC_OBTRIQ_SITE_PHASE === "education";
export function unavailableInEducation(path: string) {
  if (path.startsWith("/design-review/") || path === "/product/desktop-demo.html") return true;
  return /^\/(?:account|dashboard|login|register|reset-password|forgot-password|auth|billing|pricing|downloads|cancellation|design-lab)(?:\/|$)/.test(path);
}
