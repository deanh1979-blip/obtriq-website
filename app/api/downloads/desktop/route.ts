import { NextResponse } from "next/server";
import { createClient } from "../../../../lib/supabase/server";
import { activeEntitlement, requestOrigin } from "../../../../lib/security";
export async function GET(request: Request) {
  const c = await createClient();
  const {
    data: { user },
    error,
  } = await c.auth.getUser();
  if (error || !user)
    return NextResponse.redirect(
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
      { status: 403 },
    );
  try {
    const target = new URL(process.env.OBTRIQ_DESKTOP_DOWNLOAD_URL || "");
    if (target.protocol !== "https:") throw Error();
    return NextResponse.redirect(target);
  } catch {
    return NextResponse.json(
      { error: "No approved desktop release is configured. Contact support." },
      { status: 503 },
    );
  }
}
