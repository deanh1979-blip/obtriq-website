import { canonical } from "../../lib/site";
import type { Metadata } from "next";
import { Shell, Action } from "../components/ResearchSite";
export const metadata: Metadata = {
  title: "Support & FAQs",
  alternates: { canonical: canonical("/contact") },
  description: "Contact Obtriq for account, billing and product questions.",
};
const faqs = [
  [
    "Does Obtriq tell me what to buy?",
    "No. Obtriq provides research and educational information, not financial advice or buy/sell recommendations.",
  ],
  [
    "How do I manage or cancel my subscription?",
    "Sign in and use the existing account billing controls. If you cannot access your account, email hello@obtriq.com without sending payment card details.",
  ],
  [
    "Is mobile publicly available?",
    "No public store release is confirmed. Android has private genuine integration evidence. Earlier iOS simulator testing exists; current-version and device qualification remain outstanding.",
  ],
  [
    "Are IQ scores probabilities of success?",
    "No independently validated probability interpretation is claimed. IQ is a research aid, not a guarantee.",
  ],
  [
    "Where can I watch Obtriq LIVE?",
    "The broadcast frontend is in development. No confirmed public stream or schedule is linked here.",
  ],
  [
    "Does T+1 mean every outcome is verified tomorrow?",
    "No. Trading days, maturity and valid market-data provenance matter. Missing data cannot be treated as a verified zero.",
  ],
];
export default function Page() {
  return (
    <Shell>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">SUPPORT & FAQs</p>
          <h1>A direct line to Obtriq.</h1>
          <p className="intro">
            Questions about research access, subscriptions or the work ahead?
          </p>
        </div>
      </section>
      <div className="article-body wrap">
        <h2>Contact support</h2>
        <p>
          Email <a href="mailto:hello@obtriq.com">hello@obtriq.com</a>. Please
          do not send passwords, card information or API keys.
        </p>
        <div className="actions">
          <Action href="mailto:hello@obtriq.com">Email Obtriq</Action>
          <Action secondary href="/account">
            Open your account
          </Action>
        </div>
        <h2>Frequently asked questions</h2>
        {faqs.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </Shell>
  );
}
