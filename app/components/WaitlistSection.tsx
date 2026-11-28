"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import Container from "./ui/Container";
import { supabase } from "../lib/supabase";

export default function WaitlistSection() {
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formElement = e.currentTarget;
    const form = new FormData(formElement);

    setStatus("Submitting...");

    const { error } = await supabase.from("early_access").insert({
      first_name: form.get("first_name"),
      email: form.get("email"),
      experience: form.get("experience"),
      interest: form.get("interest"),
      message: form.get("message"),
    });

    if (error) {
      if (error.message.toLowerCase().includes("duplicate")) {
        setStatus("You are already on the early access list.");
      } else {
        setStatus(error.message);
      }
      return;
    }

    formElement.reset();
    setSuccess(true);
    setStatus("");
  }

  return (
    <section id="waitlist" className="bg-[#071a3d]">
      <Container className="py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-[0.35em] text-blue-300">
            EARLY ACCESS
          </p>

          <h2 className="mt-5 text-4xl font-semibold tracking-tight text-white md:text-5xl">
            Join the Obtriq early access list.
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Help shape the market discovery platform built for retail traders.
          </p>
        </div>

        {success ? (
          <div className="mx-auto mt-12 max-w-2xl rounded-[2rem] border border-white/10 bg-white p-8 text-center shadow-2xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
              <CheckCircle2 className="h-9 w-9 text-green-600" />
            </div>

            <h3 className="mt-6 text-3xl font-semibold text-[#071a3d]">
              You&apos;re in.
            </h3>

            <p className="mt-4 leading-7 text-slate-600">
              Thanks for joining Obtriq Early Access. You&apos;ll receive updates as
              the platform develops and beta invitations become available.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-12 max-w-2xl rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur"
          >
            <div className="grid gap-5 md:grid-cols-2">
              <input
                name="first_name"
                required
                placeholder="First name"
                className="rounded-xl border border-white/10 bg-white px-4 py-3 text-slate-900"
              />

              <input
                name="email"
                required
                type="email"
                placeholder="Email"
                className="rounded-xl border border-white/10 bg-white px-4 py-3 text-slate-900"
              />

              <select
                name="experience"
                className="rounded-xl border border-white/10 bg-white px-4 py-3 text-slate-900"
              >
                <option value="">Trading experience</option>
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>

              <select
                name="interest"
                className="rounded-xl border border-white/10 bg-white px-4 py-3 text-slate-900"
              >
                <option value="">Main interest</option>
                <option>SEC filings</option>
                <option>Catalyst discovery</option>
                <option>Historical outcomes</option>
                <option>Pattern research</option>
              </select>
            </div>

            <textarea
              name="message"
              placeholder="Anything you want Obtriq to help you research?"
              className="mt-5 min-h-28 w-full rounded-xl border border-white/10 bg-white px-4 py-3 text-slate-900"
            />

            <button className="mt-6 w-full rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#071a3d]">
              Join Early Access
            </button>

            {status && (
              <p className="mt-4 text-center text-sm text-slate-300">
                {status}
              </p>
            )}
          </form>
        )}
      </Container>
    </section>
  );
}
