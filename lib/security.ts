export function safeNext(
  value: string | null | undefined,
  fallback = "/account",
) {
  if (
    !value ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    /[\\\u0000-\u0020]/.test(value)
  )
    return fallback;
  try {
    const u = new URL(value, "https://obtriq.invalid");
    return u.origin === "https://obtriq.invalid"
      ? u.pathname + u.search + u.hash
      : fallback;
  } catch {
    return fallback;
  }
}
export function sameOrigin(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site") return false;
  const value = request.headers.get("origin");
  if (!value) return true;
  try {
    const origin = new URL(value);
    const host = request.headers.get("host") || new URL(request.url).host;
    const protocol =
      (request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() ||
        new URL(request.url).protocol.replace(":", "")) + ":";
    return (
      ["http:", "https:"].includes(origin.protocol) &&
      origin.protocol === protocol &&
      origin.host === host
    );
  } catch {
    return false;
  }
}
export function stripeRedirect(value: unknown, type: "checkout" | "portal") {
  if (typeof value !== "string") return null;
  try {
    const u = new URL(value);
    const allowed =
      type === "checkout" ? ["checkout.stripe.com"] : ["billing.stripe.com"];
    return u.protocol === "https:" &&
      !u.username &&
      !u.password &&
      allowed.includes(u.hostname) &&
      (!u.port || u.port === "443")
      ? u.href
      : null;
  } catch {
    return null;
  }
}
export type Entitlement = {
  status?: string | null;
  desktop_access?: boolean;
  access_expires_at?: string | null;
};
export function activeEntitlement(
  e: Entitlement | null | undefined,
  now = Date.now(),
) {
  if (e?.status !== "active" || e.desktop_access !== true) return false;
  if (
    typeof e.access_expires_at !== "string" ||
    !e.access_expires_at.trim()
  )
    return false;
  const expires = Date.parse(e.access_expires_at);
  return Number.isFinite(expires) && expires > now;
}

export function requestOrigin(request: Request) {
  if (process.env.OBTRIQ_RELEASE_ENV === "production") {
    const u = new URL(
      process.env.NEXT_PUBLIC_SITE_URL || "https://www.obtriq.com",
    );
    if (u.protocol !== "https:") throw Error("HTTPS origin required");
    return u.origin;
  }
  const url = new URL(request.url);
  const host = request.headers.get("host") || url.host;
  const candidate = new URL(`${url.protocol}//${host}`);
  const allowed = ["127.0.0.1", "localhost", "[::1]"];
  if (
    allowed.includes(candidate.hostname) ||
    candidate.host === process.env.VERCEL_URL
  )
    return candidate.origin;
  if (
    process.env.NEXT_PUBLIC_SITE_URL &&
    candidate.origin === new URL(process.env.NEXT_PUBLIC_SITE_URL).origin
  )
    return candidate.origin;
  throw Error("Unrecognised website origin");
}
