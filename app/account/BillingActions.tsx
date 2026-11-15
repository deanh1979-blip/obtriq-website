"use client";

import { useState } from "react";

async function begin(endpoint: string) {
  const response = await fetch(endpoint, {
    method: "POST",
  });

  const text = await response.text();

  let payload: any = {};

  if (text) {
    try {
      payload = JSON.parse(text);
    } catch {
      throw new Error("Billing service returned an invalid response");
    }
  }

  if (!response.ok) {
    throw new Error(
      payload?.error || `Billing request failed (${response.status})`,
    );
  }

  if (!payload?.url) {
    throw new Error("Billing service did not return a redirect URL");
  }

  window.location.assign(payload.url);
}

export default function BillingActions({
  hasStripeCustomer,
  active,
}: {
  hasStripeCustomer: boolean;
  active: boolean;
}) {
  const [busy, setBusy] = useState<"checkout" | "portal" | null>(null);
  const [error, setError] = useState("");

  async function run(
    type: "checkout" | "portal",
    endpoint: string,
  ) {
    if (busy !== null) return;

    setBusy(type);
    setError("");

    try {
      await begin(endpoint);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Billing request failed",
      );
      setBusy(null);
    }
  }

  return (
    <div className="mt-8 rounded-2xl border border-white/10 bg-slate-950/40 p-5">
      <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
        Billing
      </p>

      <p className="mt-2 text-sm text-slate-300">
        {active
          ? "Your Obtriq subscription is active."
          : "Subscribe to activate Obtriq desktop and research access."}
      </p>

      <div className="mt-4 flex flex-wrap gap-3">
        {!active && (
          <button
            type="button"
            disabled={busy !== null}
            onClick={() => run("checkout", "/api/billing/checkout")}
            className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-950 disabled:opacity-60"
          >
            {busy === "checkout"
              ? "Opening checkout..."
              : "Subscribe"}
          </button>
        )}

        {hasStripeCustomer && (
          <button
            type="button"
            disabled={busy !== null}
            onClick={() => run("portal", "/api/billing/portal")}
            className="rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
          >
            {busy === "portal"
              ? "Opening billing..."
              : "Manage billing"}
          </button>
        )}
      </div>

      {error && (
        <p className="mt-3 text-sm text-amber-300">
          {error}
        </p>
      )}
    </div>
  );
}