import { NextResponse } from "next/server";
import { createClient } from "../../../../lib/supabase/server";
export async function GET() {
  try {
    const c = await createClient();
    const {
      data: { user },
      error,
    } = await c.auth.getUser();
    if (error || !user)
      return NextResponse.json({ error: "Sign in required" }, { status: 401 });
    const results = await Promise.all([
      c
        .from("profiles")
        .select("full_name,created_at")
        .eq("id", user.id)
        .maybeSingle(),
      c
        .from("entitlements")
        .select("plan_code,status,desktop_access,access_expires_at")
        .eq("user_id", user.id)
        .maybeSingle(),
      c
        .from("subscriptions")
        .select("provider,status,current_period_end,cancel_at_period_end")
        .eq("user_id", user.id)
        .maybeSingle(),
    ]);
    if (results.some((x) => x.error))
      return NextResponse.json(
        { error: "Unable to load all records" },
        { status: 502 },
      );
    return new Response(
      JSON.stringify(
        {
          generated_at: new Date().toISOString(),
          account: {
            id: user.id,
            email: user.email,
            display_name: user.user_metadata?.full_name,
          },
          profile: results[0].data,
          entitlement: results[1].data,
          subscription: results[2].data,
        },
        null,
        2,
      ),
      {
        headers: {
          "Content-Type": "application/json",
          "Content-Disposition":
            "attachment; filename=obtriq-account-records.json",
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff",
        },
      },
    );
  } catch {
    return NextResponse.json(
      { error: "Account export unavailable" },
      { status: 502 },
    );
  }
}
