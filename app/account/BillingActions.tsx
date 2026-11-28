"use client";
import { useState } from "react";
import { stripeRedirect } from "../../lib/security";
export default function BillingActions({
  hasStripeCustomer,
  active,
}: {
  hasStripeCustomer: boolean;
  active: boolean;
}) {
  const [busy, setBusy] = useState<"checkout" | "portal" | null>(null);
  const [error, setError] = useState("");
  async function run(type: "checkout" | "portal") {
    if (busy) return;
    setBusy(type);
    setError("");
    try {
      const r = await fetch(`/api/billing/${type}`, {
        method: "POST",
        signal: AbortSignal.timeout(20000),
      });
      let payload;
      try {
        payload = await r.json();
      } catch {
        throw Error(
          "Billing returned an invalid response. Contact support if this continues.",
        );
      }
      if (!r.ok)
        throw Error(
          payload.error || "Billing is unavailable. Please try again.",
        );
      const url = stripeRedirect(payload.url, type);
      if (!url) throw Error("Billing returned an invalid destination.");
      location.assign(url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Billing could not be opened.");
      setBusy(null);
    }
  }
  return (
    <section className="account-section">
      <h2>Subscription & billing</h2>
      <p>
        {active
          ? "Manage your payment method, invoices and subscription in the secure Stripe billing portal."
          : hasStripeCustomer
            ? "Review your existing subscription before starting another payment. Your billing portal shows the current state."
            : "Review the membership price and terms in Stripe checkout before making a payment."}
      </p>
      <div className="account-actions">
        {!hasStripeCustomer && !active && (
          <button
            className="button"
            disabled={!!busy}
            onClick={() => run("checkout")}
          >
            {busy === "checkout"
              ? "Opening checkout…"
              : "Review secure checkout"}
          </button>
        )}
        {hasStripeCustomer && (
          <button
            className="button"
            disabled={!!busy}
            onClick={() => run("portal")}
          >
            {busy === "portal"
              ? "Opening billing…"
              : "Manage subscription & invoices"}
          </button>
        )}
        <a className="button secondary" href="/cancellation">
          Cancellation & refunds
        </a>
      </div>
      {error && (
        <p role="alert" className="form-message error">
          {error}
        </p>
      )}
    </section>
  );
}
