import { NextResponse } from "next/server";
import { createClient } from "../../../../lib/supabase/server";
import { activeEntitlement } from "../../../../lib/security";
export async function GET() {
  try {
    const c = await createClient();
    const {
      data: { user },
      error,
    } = await c.auth.getUser();
    if (error || !user)
      return NextResponse.json({ error: "Sign in required" }, { status: 401 });
    const { data, error: e } = await c
      .from("entitlements")
      .select("status,desktop_access,access_expires_at")
      .eq("user_id", user.id)
      .maybeSingle();
    if (e)
      return NextResponse.json(
        { error: "Status unavailable" },
        { status: 502 },
      );
    return NextResponse.json(
      { active: activeEntitlement(data) },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json({ error: "Status unavailable" }, { status: 502 });
  }
}
