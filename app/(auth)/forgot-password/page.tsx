"use client";
import { FormEvent, useState } from "react";
import { createClient } from "../../../lib/supabase";
export default function ForgotPasswordPage() {
  const [message,setMessage]=useState(""); const [pending,setPending]=useState(false);
  async function handleSubmit(event:FormEvent<HTMLFormElement>){event.preventDefault();setPending(true);setMessage("");const data=new FormData(event.currentTarget);const email=String(data.get("email")||"").trim();const {error}=await createClient().auth.resetPasswordForEmail(email,{redirectTo:`${window.location.origin}/reset-password`});setMessage(error?error.message:"A password-reset link has been sent.");setPending(false);}
  return <section className="rounded-3xl border border-white/10 bg-white/[0.06] p-8 shadow-2xl"><h1 className="text-3xl font-semibold">Reset your password</h1><p className="mt-3 text-sm leading-6 text-slate-300">Enter the email address associated with your Obtriq account.</p><form onSubmit={handleSubmit} className="mt-8 space-y-5"><input required type="email" name="email" autoComplete="email" placeholder="Email address" className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 outline-none focus:border-cyan-400" />{message&&<p className="text-sm text-cyan-200">{message}</p>}<button disabled={pending} className="w-full rounded-xl bg-white px-4 py-3 font-semibold text-slate-950 disabled:opacity-60">{pending?"Sending...":"Send reset link"}</button></form></section>;
}
