import {
  Shell,
  Action,
  Heading,
  ProductImage,
  Status,
} from "./components/ResearchSite";
export default function Home() {
  return (
    <Shell>
      <section className="hero">
        <div className="wrap">
          <div className="hero-topline">
            <span>INDEPENDENT THINKING. CONNECTED EVIDENCE.</span>
            <span>US EQUITIES / CATALYST RESEARCH</span>
          </div>
          <div className="hero-grid">
            <div>
              <p className="eyebrow">THE OBTRIQ RESEARCH PLATFORM</p>
              <h1>
                Signal
                <br />
                over <span>noise.</span>
              </h1>
            </div>
            <div className="hero-copy">
              <p>
                Every market move has a story.
                <br />
                Start with the evidence.
              </p>
              <div className="intro">
                Connect SEC filings, company news and historical context in one
                focused research workflow.
              </div>
              <div className="actions">
                <Action href="/platform">Explore the platform</Action>
                <Action secondary href="/methodology">
                  See the method
                </Action>
              </div>
              <div className="hero-footnote">
                <span className="pulse" /> Active development · availability
                varies by feature
              </div>
            </div>
          </div>
          <ProductImage />
        </div>
      </section>
      <div className="source-band">
        <div className="wrap">
          <span>BUILT AROUND THE SOURCE</span>
          <strong>SEC filings</strong>
          <strong>Company news</strong>
          <strong>Catalyst context</strong>
          <strong>Historical outcomes</strong>
        </div>
      </div>
      <section className="section wrap">
        <Heading
          eyebrow="01 / DISCOVER → INVESTIGATE → REVIEW"
          title="A clearer path from event to understanding."
        >
          Research starts with what happened, then asks what the evidence can
          actually support.
        </Heading>
        <div className="research-grid">
          {[
            [
              "01",
              "Find the event",
              "Surface filings and company news. Separate the original source from the interpretation.",
            ],
            [
              "02",
              "Build the context",
              "Investigate catalyst type, timing and historical matches. Use IQ as a research aid.",
            ],
            [
              "03",
              "Review the outcome",
              "Follow maturity and data provenance before treating an outcome as evidence.",
            ],
          ].map(([n, title, body]) => (
            <article key={n}>
              <span className="index">{n} /</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
        <Action secondary href="/methodology">
          Inside the research process
        </Action>
      </section>
      <section className="dark-section">
        <div className="wrap split">
          <div>
            <p className="eyebrow">THE WORKSPACE</p>
            <h2>
              More context.
              <br />
              Less tab switching.
            </h2>
            <p className="intro">
              Intelligence, Research, the 8-K Scanner, Titan news and
              Calibration form the desktop research environment.
            </p>
            <Action href="/desktop">Explore desktop</Action>
          </div>
          <div className="feature-list">
            {[
              [
                "SEC intelligence",
                "Investigate material filings and their underlying source.",
              ],
              [
                "News & catalysts",
                "Read event context alongside relevant company coverage.",
              ],
              [
                "IQ & historical research",
                "Use structured comparisons with explicit evidence limits.",
              ],
            ].map(([t, b]) => (
              <article key={t}>
                <h3>
                  {t}
                  <span aria-hidden="true">↗</span>
                </h3>
                <p>{b}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section wrap">
        <div className="section-row">
          <Heading
            eyebrow="ONE PLATFORM. AN EXPANDING VIEW."
            title="Research, wherever you follow it."
          />
          <Action secondary href="/roadmap">
            View availability
          </Action>
        </div>
        <div className="channel-grid">
          <a className="channel desktop-channel" href="/desktop">
            <Status>Existing research workspace</Status>
            <span className="channel-symbol" aria-hidden="true">
              ▤
            </span>
            <h3>The desktop perspective.</h3>
            <p>
              A focused environment for investigating market events and their
              historical context.
            </p>
            <span className="text-link">Explore desktop ↗</span>
          </a>
          <a className="channel" href="/mobile">
            <Status>In development</Status>
            <span className="channel-symbol" aria-hidden="true">
              ▯
            </span>
            <h3>The mobile companion.</h3>
            <p>
              Android tested in private isolation. Production integration and
              iOS qualification remain ahead.
            </p>
            <span className="text-link">Meet mobile ↗</span>
          </a>
          <a className="channel" href="/live">
            <Status>In development</Status>
            <span className="channel-symbol" aria-hidden="true">
              ◉
            </span>
            <h3>A shared market view.</h3>
            <p>
              Obtriq LIVE brings a broadcast format to the research workflow.
              Public availability is unconfirmed.
            </p>
            <span className="text-link">Discover LIVE ↗</span>
          </a>
        </div>
      </section>
      <section className="evidence-section">
        <div className="wrap split">
          <div>
            <p className="eyebrow">EVIDENCE BEFORE CONFIDENCE</p>
            <h2>
              The result matters.
              <br />
              So does how it was measured.
            </h2>
          </div>
          <div>
            <p className="intro">
              A score is not a promise. A recorded outcome is not automatically
              a verified result. Obtriq’s reporting direction puts maturity,
              source provenance and unresolved data in view.
            </p>
            <p>
              No independently validated performance record or positive trading
              edge is claimed on this website.
            </p>
            <Action secondary href="/performance">
              Understand the evidence standard
            </Action>
          </div>
        </div>
      </section>
      <section className="section wrap">
        <div className="section-row">
          <Heading
            eyebrow="THE RESEARCH LIBRARY"
            title="Build your understanding."
          />
          <Action secondary href="/learn">
            All guides
          </Action>
        </div>
        <div className="article-grid">
          {[
            ["SEC FILINGS", "What is an 8-K filing?", "what-is-an-8-k-filing"],
            [
              "CATALYST RESEARCH",
              "Why do stocks move on news?",
              "why-do-stocks-move-on-news",
            ],
            [
              "RESEARCH DISCIPLINE",
              "Build evidence-based conviction",
              "how-to-build-evidence-based-conviction",
            ],
          ].map(([c, t, s]) => (
            <a className="article-link" href={`/research-library/${s}`} key={s}>
              <span className="eyebrow">{c}</span>
              <h3>{t}</h3>
              <span className="text-link">Read guide ↗</span>
            </a>
          ))}
        </div>
      </section>
      <section className="cta-section">
        <div className="wrap">
          <p className="eyebrow">START WITH A BETTER QUESTION</p>
          <h2>What’s behind the move?</h2>
          <p>Explore the platform, its capabilities and the work ahead.</p>
          <div className="actions">
            <Action href="/pricing">Explore membership</Action>
            <Action secondary href="/contact">
              Talk to Obtriq
            </Action>
          </div>
        </div>
      </section>
    </Shell>
  );
}
