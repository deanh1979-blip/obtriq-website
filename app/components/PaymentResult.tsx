"use client";
import Link from "next/link";

import { useState } from "react";
export default function PaymentResult({
  kind,
}: {
  kind: "success" | "cancelled";
}) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <>
      <h1>
        {kind === "success"
          ? "Return from checkout"
          : "Checkout was not completed."}
      </h1>
      <p>
        {kind === "success"
          ? "A return URL is not proof of payment or access. Your account reflects the authoritative subscription and entitlement after the payment service has processed the event."
          : "If you cancelled before payment, a new membership should not be activated. If a payment may have completed in another tab, check your account before trying again."}
      </p>
      {kind === "success" && (
        <button
          className="button"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            try {
              const r = await fetch("/api/account/status", {
                cache: "no-store",
              });
              const p = await r.json();
              setMessage(
                r.ok
                  ? p.active
                    ? "Your research entitlement is active. Open your account for release access."
                    : "Your access is not active yet. Check the subscription state in your account or contact support."
                  : "Sign in to check your entitlement.",
              );
            } catch {
              setMessage(
                "Account status could not be reached. Please open your account.",
              );
            } finally {
              setBusy(false);
            }
          }}
        >
          {busy ? "Checking…" : "Check entitlement status"}
        </button>
      )}
      {message && (
        <p role="status" className="form-message">
          {message}
        </p>
      )}
      <div className="actions">
        <Link className="button secondary" href="/account">
          Open your account
        </Link>
        <Link className="button secondary" href="/contact">
          Contact support
        </Link>
      </div>
    </>
  );
}
