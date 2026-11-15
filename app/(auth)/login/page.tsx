"use client";
import { FormEvent, useState } from "react";
import { createClient } from "../../../lib/supabase";

export default function LoginPage() {
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setPending(true); setMessage("");
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") || "").trim();
    const password = String(data.get("password") || "");
    const { error } = await createClient().auth.signInWithPassword({ email, password });
    if (error) { setMessage(error.message); setPending(false); return; }
    window.location.assign("/account");
  }
  return <section className="rounded-3xl border border-white/10 bg-white/[0.06] p-8 shadow-2xl">
    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">Customer access</p>
    <h1 className="mt-3 text-3xl font-semibold">Sign in to Obtriq</h1>
    <p className="mt-3 text-sm leading-6 text-slate-300">Access your account, subscription status and future desktop licence.</p>
    <form onSubmit={handleSubmit} className="mt-8 space-y-5">
      <label className="block text-sm"><span className="mb-2 block text-slate-300">Email address</span><input required type="email" name="email" autoComplete="email" className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none focus:border-cyan-400" /></label>
      <label className="block text-sm"><span className="mb-2 block text-slate-300">Password</span><input required type="password" name="password" autoComplete="current-password" className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none focus:border-cyan-400" /></label>
      {message && <p className="text-sm text-amber-300">{message}</p>}
      <button disabled={pending} className="w-full rounded-xl bg-white px-4 py-3 font-semibold text-slate-950 disabled:opacity-60">{pending ? "Signing in..." : "Sign in"}</button>
    </form>
    <div className="mt-6 flex justify-between text-sm text-slate-300"><a className="hover:text-white" href="/forgot-password">Forgot password?</a><a className="hover:text-white" href="/register">Create account</a></div>
  </section>;
}
