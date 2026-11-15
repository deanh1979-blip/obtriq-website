import type { Metadata } from "next";
import { Shell } from "../components/ResearchSite";
export const metadata: Metadata = { title: "Privacy Policy" };
export default function Page() {
  return (
    <Shell>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">LEGAL INFORMATION</p>
          <h1>Privacy Policy</h1>
        </div>
      </section>
      <div className="article-body wrap">
        <p>
          The existing source website does not yet contain a complete privacy
          notice. It states that details of collection, use and privacy requests
          will be provided.
        </p>
        <div className="notice">
          Preview release gate: this notice is incomplete and requires
          owner/legal completion before public release. This redesign does not
          supersede existing customer agreements or add new consent.
        </div>
        <h2>Questions</h2>
        <p>
          Contact <a href="mailto:hello@obtriq.com">hello@obtriq.com</a>.
        </p>
      </div>
    </Shell>
  );
}
