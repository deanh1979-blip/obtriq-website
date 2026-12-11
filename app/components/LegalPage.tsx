
import Link from "next/link";
import { Shell } from "./ResearchSite";
import { legalPages } from "../lib/legal";
import { site } from "../../lib/site";
export default function LegalPage({ kind }: { kind: string }) {
  if (site.educationOnly && ["cookies", "risk-disclaimer"].includes(kind)) return <Shell><section className="page-hero"><div className="wrap"><p className="eyebrow">WEBSITE INFORMATION</p><h1>{kind === "cookies" ? "Cookies & website preferences" : "Research & educational information"}</h1></div></section><div className="article-body wrap legal-copy">{kind === "cookies" ? <><h2>Current website features</h2><p>Optional aggregate audience measurement runs only after explicit consent. Advertising tracking, software account registration and billing remain disabled. Hosting and network providers may process technical request information to deliver and secure the website.</p><h2 id="preferences">Your preferences</h2><p>Use the optional measurement controls on this page to allow, decline or withdraw. Your choice lasts up to 180 days on this browser. Do Not Track and Global Privacy Control are respected.</p></> : <><h2>Educational purpose</h2><p>Obtriq publishes general educational research material and information about private software. This website does not provide personalised investment advice, buy or sell recommendations, brokerage services or trade execution.</p><h2>Evidence and limitations</h2><p>Illustrative software images use labelled synthetic data. Research scores, historical comparisons and outcome review do not establish a validated forecasting probability or a guaranteed investment return. No independently validated trading edge is claimed.</p><h2>Independent judgement</h2><p>Markets involve risk, including loss of capital. Check original disclosures, their dates and their limitations. SEC publication does not mean that the SEC has verified an issuer’s statements or endorsed an investment.</p></>}<p><Link href="/marketing/privacy.html">Privacy notice</Link> · <Link href="/marketing/terms.html">Website and community terms</Link> · <a href="mailto:privacy@obtriq.com">privacy@obtriq.com</a></p></div></Shell>;
  const p = legalPages[kind];
  const contact = kind === "privacy" ? site.privacyContact : site.support;
  return (
    <Shell>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">LEGAL & CUSTOMER INFORMATION</p>
          <h1>{p.title}</h1>
          <p className="intro">{p.description}</p>
        </div>
      </section>
      <div className="article-body wrap legal-copy">
        <nav className="legal-nav" aria-label="Legal documents">
          <Link href="/terms">Terms</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/cookies">Cookies</Link>
          <Link href="/cancellation">Cancellation & refunds</Link>
          <Link href="/risk-disclaimer">Research disclosures</Link>
        </nav>
        <p className="legal-version">Review edition · 28 November 2026</p>
        {!site.production && (
          <div className="notice warning">
            <strong>Private review edition.</strong> Operator identity, final
            contractual/privacy facts and specialist review must be completed
            before these documents are used for new commercial sales. They do
            not replace an existing customer agreement.
          </div>
        )}
        {site.operator.publicationApproved && site.seller && (
          <p>
            <strong>Operator:</strong> {site.operator.entityType === "sole_trader"
              ? `${site.seller}, trading as ${site.operator.tradingName}`
              : `${site.seller} (${site.operator.tradingName})`}
            <br />
            {site.address}
            {site.registration && (
              <>
                <br />
                Registration: {site.registration}
              </>
            )}
            {site.operator.vatNumber && <><br />VAT registration: {site.operator.vatNumber}</>}
          </p>
        )}
        {p.sections.map(([h, t]) => (
          <section key={h}>
            <h2>{h}</h2>
            <p>{t.replaceAll("hello@obtriq.com", contact)}</p>
          </section>
        ))}
        {kind === "privacy" && <section><h2>Optional audience measurement</h2><p>With your optional consent, Obtriq counts broad page views and campaign sources to understand which educational resources are useful. Measurement remains off until you allow it. Your choice is stored on this browser for up to 180 days; withdraw using the measurement controls on any public page. Do Not Track and Global Privacy Control are respected.</p><p>Daily aggregates contain date, broad page group, source and campaign categories and counts. They do not contain full URLs, search queries, email addresses, account IDs, visitor IDs, raw referrers or fingerprints. They measure page views, not unique or returning visitors, and are not joined to individual subscriptions. Aggregates are retained for up to 400 days, with expiry maintained by the regular protected reporting worker. Verification activity is excluded from public traffic reports.</p><p>Our existing Vercel website host and Supabase database provider process requests and may handle technical network information to deliver and secure the service. Choosing measurement does not subscribe you to emails or enable advertising. Contact privacy@obtriq.com about this processing.</p></section>}
        <p>
          Questions: <a href={`mailto:${contact}`}>{contact}</a>.
        </p>
      </div>
    </Shell>
  );
}
