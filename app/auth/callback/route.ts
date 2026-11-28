import { NextResponse } from "next/server";
import { createClient } from "../../../lib/supabase/server";
import { safeNext, requestOrigin } from "../../../lib/security";
export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const origin = requestOrigin(request);
  const next = safeNext(url.searchParams.get("next"));
  try {
    if (code) {
      const client = await createClient();
      const { error } = await client.auth.exchangeCodeForSession(code);
      if (!error) return NextResponse.redirect(new URL(next, origin));
    }
  } catch {}
  return NextResponse.redirect(
    new URL("/login?error=confirmation_failed", origin),
  );
}
