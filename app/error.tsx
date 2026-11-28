"use client";
import Link from "next/link";

import { Shell } from "./components/ResearchSite";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <Shell>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">SERVICE ERROR</p>
          <h1>This page could not be loaded.</h1>
          <p className="intro">
            Try again. If you recently paid, check your account before making
            another payment.
          </p>
          <div className="actions">
            <button className="button" onClick={reset}>
              Try again
            </button>
            <Link className="button secondary" href="/contact">
              Contact support
            </Link>
          </div>
        </div>
      </section>
    </Shell>
  );
}
