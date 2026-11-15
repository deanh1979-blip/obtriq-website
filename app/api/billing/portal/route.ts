import { NextResponse } from "next/server";
import { createClient } from "../../../../lib/supabase/server";

const API_BASE_URL =
  process.env.OBTRIQ_API_URL || "http://localhost:3003";

export async function POST() {
  try {
    const supabase = await createClient();

    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session?.access_token) {
      return NextResponse.json(
        { ok: false, error: "Not signed in" },
        { status: 401 },
      );
    }

    const response = await fetch(`${API_BASE_URL}/api/billing/portal`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${session.access_token}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });

    const text = await response.text();

    let payload: any = {};

    if (text) {
      try {
        payload = JSON.parse(text);
      } catch {
        payload = {
          ok: false,
          error: "Billing API returned an invalid response",
        };
      }
    }

    if (!response.ok) {
      return NextResponse.json(
        {
          ok: false,
          error:
            payload?.error ||
            `Billing API request failed (${response.status})`,
        },
        { status: response.status },
      );
    }

    return NextResponse.json(payload, { status: response.status });
  } catch (error) {
    console.error("Billing portal route failed:", error);

    return NextResponse.json(
      {
        ok: false,
        error:
          error instanceof Error
            ? error.message
            : "Unable to contact billing service",
      },
      { status: 500 },
    );
  }
}
