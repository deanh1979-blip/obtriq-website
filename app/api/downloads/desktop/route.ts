import { NextResponse } from "next/server";
import { createClient } from "../../../../lib/supabase/server";
import { activeEntitlement, requestOrigin } from "../../../../lib/security";
const privateHeaders = { "Cache-Control": "private, no-store, max-age=0", "Referrer-Policy": "no-referrer" };
function redirect(target: URL) {
  return new Response(null, { status: 307, headers: { ...privateHeaders, Location: target.href } });
}
export async function GET(request: Request) {
  const c = await createClient();
  const {
    data: { user },
    error,
  } = await c.auth.getUser();
  if (error || !user)
    return redirect(
      new URL("/login?next=/downloads", requestOrigin(request)),
    );
  const { data, error: queryError } = (await c
    .from("entitlements")
    .select("desktop_access,status,access_expires_at")
    .eq("user_id", user.id)
    .maybeSingle()) as {
    data: Parameters<typeof activeEntitlement>[0];
    error: unknown;
  };
  if (queryError || !activeEntitlement(data))
    return NextResponse.json(
      { error: "An active desktop entitlement is required." },
      { status: 403, headers: privateHeaders },
    );
  try {
    if (process.env.OBTRIQ_DESKTOP_DOWNLOAD_MODE === "private-storage") {
      // An operator assertion, backed by staging evidence, never a substitute for RLS.
      if (process.env.OBTRIQ_DESKTOP_STORAGE_RLS_QUALIFIED !== "true") throw Error();
      const bucket = process.env.OBTRIQ_DESKTOP_STORAGE_BUCKET || "";
      const object = process.env.OBTRIQ_DESKTOP_STORAGE_PATH || "";
      if (!/^[a-z0-9][a-z0-9-]{0,62}$/.test(bucket) || !object ||
          object.split("/").some(part => !/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(part) || part === "." || part === "..")) throw Error();
      const supabase = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL || "");
      if (supabase.protocol !== "https:" || supabase.username || supabase.password || supabase.port ||
          supabase.pathname !== "/" || supabase.search || supabase.hash || !/^[a-z]{20}\.supabase\.co$/.test(supabase.hostname)) throw Error();
      // Uses the authenticated cookie client, never a service-role bypass.
      const { data: signed, error: signingError } = await c.storage.from(bucket).createSignedUrl(object, 60);
      if (signingError || !signed?.signedUrl) throw Error();
      const target = new URL(signed.signedUrl);
      const expectedPath = `/storage/v1/object/sign/${bucket}/${object.split("/").map(encodeURIComponent).join("/")}`;
      if (target.origin !== supabase.origin || target.username || target.password || target.hash ||
          target.pathname !== expectedPath || target.searchParams.getAll("token").length !== 1 ||
          [...target.searchParams.keys()].some(key => key !== "token") ||
          !/^[A-Za-z0-9._-]{8,8192}$/.test(target.searchParams.get("token") || "")) throw Error();
      return redirect(target);
    }
    const localPreview = process.env.OBTRIQ_RELEASE_ENV !== "production" &&
      ["127.0.0.1", "localhost", "[::1]"].includes(new URL(request.url).hostname);
    const publicApproved = process.env.OBTRIQ_DESKTOP_DOWNLOAD_MODE === "public-installer" &&
      process.env.OBTRIQ_DESKTOP_PUBLIC_INSTALLER_APPROVED === "true";
    if (!localPreview && !publicApproved) throw Error();
    const target = new URL(process.env.OBTRIQ_DESKTOP_DOWNLOAD_URL || "");
    if (target.protocol !== "https:" || target.username || target.password || target.search || target.hash || target.port) throw Error();
    return redirect(target);
  } catch {
    return NextResponse.json(
      { error: "No approved desktop release is configured. Contact support." },
      { status: 503, headers: privateHeaders },
    );
  }
}
