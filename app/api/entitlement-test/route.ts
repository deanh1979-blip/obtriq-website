import { NextResponse } from "next/server";
import { createClient } from "../../../lib/supabase/server";

const API_BASE_URL =
  process.env.OBTRIQ_API_URL || "http://localhost:3003";

export async function GET() {
  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json(
      {
        ok: false,
        error: "You are not signed in to the Obtriq website.",
      },
      { status: 401 },
    );
  }

  const {
    data: { session },
    error: sessionError,
  } = await supabase.auth.getSession();

  if (sessionError || !session?.access_token) {
    return NextResponse.json(
      {
        ok: false,
        error: "No Supabase access token was available.",
      },
      { status: 401 },
    );
  }

  try {
    const response = await fetch(`${API_BASE_URL}/api/account/entitlement`, {
      headers: {
        Authorization: `Bearer ${session.access_token}`,
      },
      cache: "no-store",
    });

    const body = await response.json();

    return NextResponse.json(body, {
      status: response.status,
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error:
          error instanceof Error
            ? error.message
            : "Unable to contact the Obtriq API.",
      },
      { status: 500 },
    );
  }
}