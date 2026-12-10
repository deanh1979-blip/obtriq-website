
import Link from "next/link";
import { educationOnly } from "../../lib/public-release";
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
    "How do I access the desktop software?",
    "Sign in to check your membership and approved release access, then visit Software & downloads. Desktop distribution is controlled; request release access if an approved installer is not available to your account.",
  ],
  [
    "I have not received my confirmation email. What should I do?",
    "Check the email address you entered and your spam or junk folder. Open a confirmation link in the same browser where you registered. If you still cannot confirm your account, contact support using the account email address where possible.",
  ],
  [
    "What if I cannot sign in?",
    "Use Forgot password on the sign-in page to request a recovery email. Open the recovery link in the same browser where you requested it. Support will not ask you to send your password.",
  ],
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
    "Android is in private testing with connected research. Earlier iOS simulator testing exists, while current-version device qualification continues. No public App Store or Play Store release is linked here.",
  ],
  [
    "Are IQ scores probabilities of success?",
    "IQ helps organise research and ranking. Read it alongside historical matches, sample depth and evidence quality. It is not an independently validated probability of success or a guarantee.",
  ],
  [
    "Where can I watch Obtriq LIVE?",
    "The broadcast frontend is in development. No confirmed public stream or schedule is linked here.",
  ],
  [
    "Does T+1 mean every outcome is verified tomorrow?",
    "No. T+1 refers to next-trading-day review, and each outcome still needs the correct completed session, mature data and valid market-data provenance. Missing data is not a verified zero-return result.",
  ],
  [
    "My payment returned successfully. Why is access still pending?",
    "A return page alone cannot confirm membership. The payment service and your account record must be reconciled. Refresh your account status and contact support if the payment is confirmed but access remains unavailable. Avoid starting another subscription while the first is being checked.",
  ],
  [
    "Does cancelling renewal automatically refund a payment?",
    "Cancellation stops a future renewal according to your subscription terms. It is separate from a refund request or any statutory rights. Review Cancellation & refunds, or contact support about the circumstances of your payment.",
  ],
];
export default function Page() {
  if (educationOnly) return <Shell><section className="page-hero"><div className="wrap"><p className="eyebrow">CONTACT OBTRIQ</p><h1>Questions. Ideas. Research discussions.</h1><p className="intro">Contact Obtriq about the research approach, educational material or project updates.</p><div className="actions"><Action href="mailto:hello@obtriq.com">Email Obtriq</Action><Action secondary href="/learn">Explore research guides</Action></div></div></section><div className="article-body wrap"><h2>Current availability</h2><p>The software remains private. This website does not currently offer software registration, subscriptions or downloads. There is no confirmed commercial launch date.</p><h2>Privacy enquiries</h2><p>Email <a href="mailto:privacy@obtriq.com">privacy@obtriq.com</a> for privacy requests. Please do not send passwords or payment information.</p><Link href="/marketing/privacy.html">Read the privacy notice</Link></div></Shell>;
  return (
    <Shell>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">SUPPORT & FAQs</p>
          <h1>A direct line to Obtriq.</h1>
          <p className="intro">
            Help with software access, your account, membership and the research platform.
          </p>
        </div>
      </section>
      <div className="article-body wrap">
        <section className="support-intro">
        <h2>How can we help?</h2>
        <p>
          Email <a href="mailto:hello@obtriq.com">hello@obtriq.com</a> with the
          page or software version you are using and a brief description of the
          issue. For account questions, use your registered email where possible.
          Do not send passwords, card information or API keys.
        </p>
        <div className="actions">
          <Action href="mailto:hello@obtriq.com">Email Obtriq</Action>
          <Action secondary href="/account">
            Open your account
          </Action>
        </div>
        </section>
        <nav className="support-routes" aria-label="Support shortcuts">
          <Link href="/forgot-password"><strong>Account access</strong><span>Recover your password and return to your research.</span></Link>
          <Link href="/account"><strong>Membership & billing</strong><span>Check access, manage renewal and review billing.</span></Link>
          <Link href="/downloads"><strong>Software & installation</strong><span>Find approved releases and current availability.</span></Link>
        </nav>
        <h2>Frequently asked questions</h2>
        {faqs.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
        <div className="notice">
          Looking for a privacy request or your account records? Visit <Link href="/account/settings">account settings</Link> or read the <Link href="/privacy">privacy notice</Link>. Read <Link href="/cancellation">cancellation and refund information</Link> for subscription questions.
        </div>
      </div>
    </Shell>
  );
}
