import { NextResponse } from "next/server";
import { createClient } from "./supabase/server";
import { sameOrigin, stripeRedirect } from "./security";
import { readAgreementState } from "./agreements";
export async function billingRequest(
  request: Request,
  type: "checkout" | "portal",
) {
  const json = (body: object, status: number) =>
    NextResponse.json(body, {
      status,
      headers: { "Cache-Control": "no-store" },
    });
  if (!sameOrigin(request))
    return json({ ok: false, error: "Request origin is not permitted." }, 403);
  try {
    const client = await createClient();
    const {
      data: { user },
      error,
    } = await client.auth.getUser();
    if (error || !user)
      return json({ ok: false, error: "Sign in to continue." }, 401);
    const {
      data: { session },
    } = await client.auth.getSession();
    if (!session?.access_token)
      return json(
        { ok: false, error: "Your session has expired. Sign in again." },
        401,
      );
    if (type === "checkout") {
      let agreement;
      try { agreement = await readAgreementState(client,user.id); }
      catch { return json({ok:false,error:"The customer agreement is temporarily unavailable. Please try again later."},503); }
      if (!agreement.available) return json({ok:false,error:"New purchases are not open until the approved customer agreement is published."},503);
      if (!agreement.accepted) return json({ok:false,code:"AGREEMENT_REQUIRED",error:"Review and accept the current customer agreement in your account before checkout."},409);
    }
    const base = process.env.OBTRIQ_API_URL;
    if (!base)
      return json(
        {
          ok: false,
          error: "Billing is temporarily unavailable. Contact support.",
        },
        503,
      );
    const upstream = await fetch(
      `${base.replace(/\/$/, "")}/api/billing/${type}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${session.access_token}`,
          "Content-Type": "application/json",
        },
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(15000),
      },
    );
    let payload: unknown;
    try {
      payload = await upstream.json();
    } catch {
      return json(
        {
          ok: false,
          error:
            "The billing service returned an invalid response. No redirect was opened.",
        },
        502,
      );
    }
    if (!upstream.ok)
      return json(
        {
          ok: false,
          error:
            upstream.status === 401
              ? "Your session has expired. Sign in again."
              : "Billing could not be opened. Check your account or contact support.",
        },
        upstream.status >= 400 && upstream.status < 600 ? upstream.status : 502,
      );
    const url = stripeRedirect((payload as { url?: unknown })?.url, type);
    if (!url)
      return json(
        {
          ok: false,
          error: "The billing service returned an invalid destination.",
        },
        502,
      );
    return json({ ok: true, url }, 200);
  } catch {
    return json(
      {
        ok: false,
        error:
          "Unable to reach billing. Please try again. If you recently paid, check your account before retrying.",
      },
      502,
    );
  }
}
