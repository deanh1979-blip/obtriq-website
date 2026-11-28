"use client";
import Link from "next/link";

import { FormEvent, useState } from "react";
export default function AccountSettings({
  name,
  email,
}: {
  name: string;
  email: string;
}) {
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const [busy, setBusy] = useState(false);
  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const data = new FormData(e.currentTarget);
      const r = await fetch("/api/account/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName: data.get("fullName") }),
      });
      if (!r.ok)
        throw Error("Your display name could not be saved. Please try again.");
      setError(false);
      setMessage("Your display name was updated.");
    } catch (e) {
      setError(true);
      setMessage(
        e instanceof Error ? e.message : "Account settings are unavailable.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <section className="account-section">
        <h2>Profile</h2>
        <p>
          Account email: {email}. To change your sign-in email, contact support
          so the account and billing relationship can be checked.
        </p>
        <form onSubmit={save} className="form-stack">
          <label>
            Display name
            <input
              name="fullName"
              defaultValue={name}
              required
              maxLength={128}
            />
          </label>
          <button className="button" disabled={busy}>
            {busy ? "Saving…" : "Save display name"}
          </button>
          {message && (
            <p
              role={error ? "alert" : "status"}
              className={`form-message ${error ? "error" : ""}`}
            >
              {message}
            </p>
          )}
        </form>
      </section>
      <section className="account-section">
        <h2>Password & security</h2>
        <p>
          Use email recovery to choose a new password. Obtriq support will never
          ask for your current password.
        </p>
        <Link className="button secondary" href="/forgot-password">
          Request password recovery
        </Link>
      </section>
      <section className="account-section">
        <h2>Your information</h2>
        <p>
          Download the account, subscription and entitlement fields available to
          this account. This is a self-service copy of these records; contact
          support for a complete data access request.
        </p>
        <a className="button secondary" href="/api/account/export" download>
          Download account records
        </a>
      </section>
      <section className="account-section">
        <h2>Account deletion & privacy requests</h2>
        <p>
          Request deletion from your registered email where possible. If you cannot access it, explain this to support so appropriate verification can be arranged. Support must verify your
          identity, handle any active subscription and explain records that must
          be retained. A request is not an immediate deletion, and does not
          itself cancel a subscription.
        </p>
        <div className="account-actions">
          <a
            className="button secondary"
            href="mailto:hello@obtriq.com?subject=Obtriq%20account%20deletion%20request"
          >
            Request account deletion
          </a>
          <a
            className="button secondary"
            href="mailto:hello@obtriq.com?subject=Obtriq%20personal%20data%20request"
          >
            Make a data request
          </a>
        </div>
      </section>
    </>
  );
}
