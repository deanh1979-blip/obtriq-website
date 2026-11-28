"use client";
import Link from "next/link";

import { FormEvent, useState, useEffect, useSyncExternalStore } from "react";
import { createClient } from "../../lib/supabase";
import { safeNext } from "../../lib/security";
const subscribeLocation = (notify: () => void) => { window.addEventListener("popstate", notify); return () => window.removeEventListener("popstate", notify); };
const locationSearch = () => window.location.search;
const serverSearch = () => "";
type Mode = "login" | "register" | "forgot" | "reset";
const synthetic = process.env.NEXT_PUBLIC_PREVIEW_MODE === "synthetic";
const copy = {
  login: [
    "Sign in to Obtriq",
    "Your research account, subscription and software access.",
    "Sign in",
  ],
  register: [
    "Create your account",
    "Start with an account. Review membership and pricing before payment.",
    "Create account",
  ],
  forgot: [
    "Reset your password",
    "Enter your account email. If an account exists, we’ll send recovery instructions.",
    "Send recovery email",
  ],
  reset: [
    "Choose a new password",
    "Open this page from your recovery email to securely update your password.",
    "Update password",
  ],
};
export default function AuthForm({ mode, registrationEnabled = true }: { mode: Mode; registrationEnabled?: boolean }) {
  const [message, setMessage] = useState("");
  const search = useSyncExternalStore(subscribeLocation, locationSearch, serverSearch);
  const [submitted, setSubmitted] = useState(false);
  const confirmationError = !submitted && new URLSearchParams(search).has("error");
  const shownMessage = message || (confirmationError ? "That confirmation link could not be verified. Request a new email or try signing in." : "");
  const [error, setError] = useState(false);
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [ready, setReady] = useState(mode !== "reset");
  useEffect(() => {
    if (mode === "reset") {
      createClient()
        .auth.getUser()
        .then(({ data }) => {
          setReady(!!data.user);
          if (!data.user) {
            setError(true);
            setMessage(
              "The recovery session is missing or has expired. Request a new recovery email.",
            );
          }
        })
        .catch(() => {
          setError(true);
          setMessage(
            "We could not verify the recovery session. Request a new email.",
          );
        });
    }
  }, [mode]);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") || "").trim();
    const password = String(data.get("password") || "");
    setSubmitted(true);
    setPending(true);
    setMessage("");
    setError(false);
    try {
      const client = createClient();
      if (mode === "login") {
        const { error } = await client.auth.signInWithPassword({
          email,
          password,
        });
        if (error)
          throw Error(
            "Sign-in failed. Check your email and password, or use password recovery.",
          );
        location.assign(
          safeNext(new URLSearchParams(location.search).get("next")),
        );
        return;
      }
      if (mode === "register") {
        if (password.length < 8)
          throw Error(
            "Use at least 8 characters. A unique password of 12 or more is recommended.",
          );
        const { data: result, error } = await client.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: String(data.get("fullName") || "")
                .trim()
                .slice(0, 128),
            },
            emailRedirectTo: `${location.origin}/auth/callback`,
          },
        });
        if (error)
          throw Error(
            "The account could not be created. Try again or contact support.",
          );
        if (result.session) {
          location.assign("/account");
          return;
        }
        setMessage(
          "Check your inbox for the confirmation email. Confirm your email before signing in. If you have already registered, use sign-in or recovery.",
        );
        setDone(true);
        form.reset();
      }
      if (mode === "forgot") {
        const { error } = await client.auth.resetPasswordForEmail(email, {
          redirectTo: `${location.origin}/auth/callback?next=/reset-password`,
        });
        if (error)
          throw Error(
            "The recovery request could not be completed. Please try again.",
          );
        setMessage(
          "If an account exists for that email, recovery instructions will arrive shortly. Check your spam folder too.",
        );
        setDone(true);
      }
      if (mode === "reset") {
        if (password.length < 8) throw Error("Use at least 8 characters.");
        if (password !== String(data.get("confirmation") || ""))
          throw Error("The passwords do not match.");
        const { error } = await client.auth.updateUser({ password });
        if (error)
          throw Error(
            "The password could not be updated. The recovery link may have expired.",
          );
        await client.auth.signOut({ scope: "local" });
        setMessage(
          "Your password was updated. Sign in again with your new password.",
        );
        setDone(true);
      }
    } catch (err) {
      setError(true);
      setMessage(
        err instanceof Error
          ? err.message
          : "The service could not be reached. Please try again.",
      );
    } finally {
      setPending(false);
    }
  }
  if(mode==="register"&&!registrationEnabled)return <section><h1>Account registration</h1><p>New registration is not open in this review environment. Existing customers can sign in. Contact support for account access.</p><div className="form-links"><Link href="/login">Sign in</Link><a href="mailto:hello@obtriq.com">Contact support</a></div></section>;
  return (
    <section>
      <p className="eyebrow">
        {mode === "login" ? "CUSTOMER ACCESS" : "ACCOUNT SECURITY"}
      </p>
      <h1>{copy[mode][0]}</h1>
      <p>{copy[mode][1]}</p>
      {synthetic && (
        <p className="notice">
          Isolated demonstration. Use disposable .invalid details only. No real
          account, email delivery or payment is created here.
        </p>
      )}
      <form onSubmit={submit} className="form-stack">
        {mode === "register" && (
          <label>
            Full name
            <input
              required
              maxLength={128}
              name="fullName"
              autoComplete="name"
            />
          </label>
        )}
        {mode !== "reset" && (
          <label>
            Email address
            <input
              required
              type="email"
              name="email"
              maxLength={254}
              autoComplete="email"
            />
          </label>
        )}
        {mode !== "forgot" && (
          <label>
            {mode === "reset" ? "New password" : "Password"}
            <input
              required
              type="password"
              name="password"
              minLength={mode === "login" ? 1 : 8}
              maxLength={128}
              autoComplete={
                mode === "login" ? "current-password" : "new-password"
              }
            />
          </label>
        )}
        {mode === "reset" && (
          <label>
            Confirm new password
            <input
              required
              type="password"
              name="confirmation"
              minLength={8}
              maxLength={128}
              autoComplete="new-password"
            />
          </label>
        )}
        {mode === "register" && (
          <label className="consent-label">
            <input type="checkbox" required name="terms" />{" "}
            <span>
              {synthetic ? (
                <>
                  I understand this is a synthetic test, with{" "}
                  <Link href="/terms">draft terms</Link> available for review.
                </>
              ) : (
                <>
                  I have read the <Link href="/privacy">privacy notice</Link>. Membership requires separate review and recorded acceptance of the published customer agreement before checkout.
                </>
              )}
            </span>
          </label>
        )}
        {shownMessage && (
          <p
            className={`form-message ${error || confirmationError ? "error" : ""}`}
            role={error || confirmationError ? "alert" : "status"}
          >
            {shownMessage}
          </p>
        )}
        {!done && (
          <button className="button" disabled={pending || !ready}>
            {pending ? "Please wait…" : copy[mode][2]}
          </button>
        )}
      </form>
      <div className="form-links">
        {mode !== "login" && <Link href="/login">Back to sign in</Link>}
        {mode === "login" && (
          <>
            <Link href="/forgot-password">Forgot password?</Link>
            <Link href="/register">Create an account</Link>
          </>
        )}
        {mode === "reset" && !ready && (
          <Link href="/forgot-password">Request a new recovery email</Link>
        )}
      </div>
      <p className="form-note" style={{ marginTop: 24 }}>
        Need help? <a href="mailto:hello@obtriq.com">Contact support</a>. Never
        send your password.
      </p>
    </section>
  );
}
