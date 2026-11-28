import { NextResponse } from "next/server";
import { createClient } from "./supabase/server";
import { sameOrigin, stripeRedirect } from "./security";
import { readAgreementState } from "./agreements";
import { membership, validMembershipInterval } from "./membership";
export async function billingRequest(
  request: Request,
  type: "checkout" | "portal" | "catalog" | "trial",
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
    let interval: "month" | "year" = "month";
    if (type === "checkout") {
      let body: {interval?: unknown} = {};
      try { const raw = await request.text(); if (raw.length > 1024) return json({error:"Invalid membership selection."},400); body = raw ? JSON.parse(raw) : {}; }
      catch { return json({error:"Invalid membership selection."},400); }
      if (body?.interval !== undefined && !validMembershipInterval(body.interval)) return json({error:"Choose monthly or annual membership."},400);
      interval = body?.interval === "year" ? "year" : "month";
    }
    if (type === "checkout" || type === "trial") {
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
        method: type === "catalog" ? "GET" : "POST",
        headers: {
          Authorization: `Bearer ${session.access_token}`,
          "Content-Type": "application/json",
        },
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(15000),
        ...(type === "checkout" ? {body:JSON.stringify({interval})} : {}),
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
    if (type === "catalog") {
      const p = payload as {currency?:unknown;standard?:{month?:unknown;year?:unknown};founding?:{month?:unknown;year?:unknown;limit?:unknown;available?:unknown};trial?:{days?:unknown;cardRequired?:unknown;available?:unknown;eligible?:unknown};qualification?:{enabled?:unknown};sharedDesktopMobile?:unknown};
      if (p?.currency !== membership.currency || p.standard?.month !== membership.standard.month || p.standard?.year !== membership.standard.year || p.founding?.month !== membership.founding.month || p.founding?.year !== membership.founding.year || p.founding?.limit !== membership.founding.limit || p.trial?.days !== membership.trial.days || p.trial?.cardRequired !== false || typeof p.qualification?.enabled !== "boolean" || typeof p.founding?.available !== "boolean" || typeof p.trial?.available !== "boolean" || typeof p.trial?.eligible !== "boolean" || p.sharedDesktopMobile !== true) return json({error:"Membership configuration is unavailable."},502);
      return json({currency:p.currency,standard:{month:p.standard.month,year:p.standard.year},founding:{month:p.founding.month,year:p.founding.year,limit:p.founding.limit,available:p.founding.available},trial:{days:p.trial.days,cardRequired:false,available:p.trial.available,eligible:p.trial.eligible},qualification:{enabled:p.qualification.enabled},sharedDesktopMobile:true},200);
    }
    if (type === "trial") {
      const p = payload as {ok?:unknown;expiresAt?:unknown;days?:unknown;cardRequired?:unknown;automaticBilling?:unknown};
      if (p?.ok !== true || typeof p.expiresAt !== "string" || !Number.isFinite(Date.parse(p.expiresAt)) || p.days !== 14 || p.cardRequired !== false || p.automaticBilling !== false) return json({error:"Trial state could not be confirmed. Refresh your account before retrying."},502);
      return json({ok:true,expiresAt:p.expiresAt,days:14,cardRequired:false,automaticBilling:false},200);
    }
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
