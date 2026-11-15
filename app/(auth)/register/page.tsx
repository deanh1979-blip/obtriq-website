"use client";

import { FormEvent, useState } from "react";
import { createClient } from "../../../lib/supabase";

export default function RegisterPage() {
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;

    setPending(true);
    setMessage("");

    const data = new FormData(form);
    const fullName = String(data.get("fullName") || "").trim();
    const email = String(data.get("email") || "").trim();
    const password = String(data.get("password") || "");

    if (password.length < 8) {
      setMessage("Use at least 8 characters for the password.");
      setPending(false);
      return;
    }

    const { error } = await createClient().auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      setMessage(error.message);
      setPending(false);
      return;
    }

    setMessage("Check your email and confirm the account before signing in.");
    setPending(false);
    form.reset();
  }

  return (
    <section className="rounded-3xl border border-white/10 bg-white/[0.06] p-8 shadow-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">
        Early customer account
      </p>

      <h1 className="mt-3 text-3xl font-semibold">
        Create an Obtriq account
      </h1>

      <p className="mt-3 text-sm leading-6 text-slate-300">
        Payments are not enabled yet. This account will be used for access testing.
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        <label className="block text-sm">
          <span className="mb-2 block text-slate-300">Name</span>
          <input
            required
            name="fullName"
            autoComplete="name"
            className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none focus:border-cyan-400"
          />
        </label>

        <label className="block text-sm">
          <span className="mb-2 block text-slate-300">Email address</span>
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none focus:border-cyan-400"
          />
        </label>

        <label className="block text-sm">
          <span className="mb-2 block text-slate-300">Password</span>
          <input
            required
            minLength={8}
            type="password"
            name="password"
            autoComplete="new-password"
            className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none focus:border-cyan-400"
          />
        </label>

        {message && (
          <p className="text-sm text-cyan-200">
            {message}
          </p>
        )}

        <button
          disabled={pending}
          className="w-full rounded-xl bg-white px-4 py-3 font-semibold text-slate-950 disabled:opacity-60"
        >
          {pending ? "Creating account..." : "Create account"}
        </button>
      </form>

      <p className="mt-6 text-sm text-slate-300">
        Already registered?{" "}
        <a className="text-white" href="/login">
          Sign in
        </a>
      </p>
    </section>
  );
}