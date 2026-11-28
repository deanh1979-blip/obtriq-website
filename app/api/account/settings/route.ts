import { NextResponse } from "next/server";
import { createClient } from "../../../../lib/supabase/server";
import { sameOrigin } from "../../../../lib/security";
export async function POST(request: Request) {
  if (!sameOrigin(request))
    return NextResponse.json({ error: "Invalid origin" }, { status: 403 });
  try {
    const c = await createClient();
    const {
      data: { user },
      error,
    } = await c.auth.getUser();
    if (error || !user)
      return NextResponse.json({ error: "Sign in required" }, { status: 401 });
    const body = await request.json();
    const name: string =
      typeof body.fullName === "string" ? body.fullName.trim() : "";
    if (
      !name ||
      name.length > 128 ||
      Array.from(name).some((c) => c.charCodeAt(0) < 32)
    )
      return NextResponse.json(
        { error: "Enter a valid name" },
        { status: 400 },
      );
    const { error: updateError } = await c.auth.updateUser({
      data: { full_name: name },
    });
    if (updateError)
      return NextResponse.json({ error: "Unable to save" }, { status: 502 });
    return NextResponse.json(
      { ok: true },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to save settings" },
      { status: 502 },
    );
  }
}
