
import Link from "next/link";
import { Shell } from "./ResearchSite";
import { legalPages } from "../lib/legal";
import { site } from "../../lib/site";
export default function LegalPage({ kind }: { kind: string }) {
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
        {kind === "privacy" && <section><h2>Prepared optional audience measurement</h2><p>Optional measurement is disabled in this review. If separately activated, it runs only after you choose to allow it, respects Do Not Track and Global Privacy Control, and can be turned off using the same control. The preference is stored on your device without a unique visitor identifier. Application aggregates contain only date, broad page group, source category, campaign category and page-view count. They do not store your IP address, device fingerprint, full page URL, search query, email address or account ID. Hosting and network providers may still process technical information to deliver the website. These figures are page views, not unique visitors, and are not joined to individual subscriptions. Aggregates older than 90 days are removed by the next enabled collection cycle; final retention maintenance and processor arrangements require review before activation.</p></section>}
        <p>
          Questions: <a href={`mailto:${contact}`}>{contact}</a>.
        </p>
      </div>
    </Shell>
  );
}
