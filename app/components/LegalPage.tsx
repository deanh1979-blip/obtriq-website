import { Shell } from "./ResearchSite";
import { legalPages } from "../lib/legal";
import { site } from "../../lib/site";
export default function LegalPage({ kind }: { kind: string }) {
  const p = legalPages[kind];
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
          <a href="/terms">Terms</a>
          <a href="/privacy">Privacy</a>
          <a href="/cookies">Cookies</a>
          <a href="/cancellation">Cancellation & refunds</a>
          <a href="/risk-disclaimer">Research disclosures</a>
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
        {site.seller && (
          <p>
            <strong>Operator:</strong> {site.seller}
            <br />
            {site.address}
            {site.registration && (
              <>
                <br />
                Registration: {site.registration}
              </>
            )}
          </p>
        )}
        {p.sections.map(([h, t]) => (
          <section key={h}>
            <h2>{h}</h2>
            <p>{t}</p>
          </section>
        ))}
        <p>
          Questions: <a href="mailto:hello@obtriq.com">hello@obtriq.com</a>.
        </p>
      </div>
    </Shell>
  );
}
