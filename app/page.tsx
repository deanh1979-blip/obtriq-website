import { Shell, Action, Heading } from "./components/ResearchSite";
import ProductExplorer from "./components/ProductExplorer";
export default function Home() {
  return (
    <Shell>
      <section className="home-hero" id="research">
        <div className="wrap">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">FINANCIAL RESEARCH & INTELLIGENCE</p>
              <h1>
                Understand the event.
                <br />
                <span>Research what follows.</span>
              </h1>
              <p className="hero-description">
                SEC filings, company news and historical context. Connected in
                one research platform.
              </p>
              <div className="actions">
                <Action href="/platform">Explore the platform</Action>
                <Action secondary href="/pricing">
                  View membership
                </Action>
              </div>
              <p className="hero-tagline">Signal over noise.</p>
              <div className="hero-scope">
                <span>US equities</span>
                <span>Event-driven research</span>
                <span>Desktop + mobile</span>
              </div>
            </div>
            <ProductExplorer />
          </div>
          <div className="capability-strip">
            <span className="strip-title">THE RESEARCH WORKFLOW</span>
            <span>Source disclosure</span>
            <span>Catalyst classification</span>
            <span>Historical comparison</span>
            <span>Outcome review</span>
          </div>
        </div>
      </section>
      <section className="section wrap" id="product">
        <div className="section-row">
          <Heading
            eyebrow="MORE THAN A HEADLINE"
            title="The announcement is the starting point."
          >
            A filing or news item tells you what was said. Obtriq helps you
            investigate the event, compare its context and follow the resulting
            record.
          </Heading>
          <a className="text-link" href="/methodology">
            Explore the methodology
          </a>
        </div>
        <div className="workflow-editorial">
          <article>
            <span className="workflow-tag">SOURCE</span>
            <h3>Read the original.</h3>
            <p>
              Work from company disclosures and source-linked news. Distinguish
              an original event from an amendment, financing or completion.
            </p>
            <a href="/platform#filings">SEC & news intelligence</a>
          </article>
          <article>
            <span className="workflow-tag">CONTEXT</span>
            <h3>Investigate the comparison.</h3>
            <p>
              Explore classifications, IQ research scores and historical
              matches. Understand what is comparable, and where the evidence is
              thin.
            </p>
            <a href="/methodology#scoring">IQ & historical research</a>
          </article>
          <article>
            <span className="workflow-tag">OUTCOME</span>
            <h3>Keep the result accountable.</h3>
            <p>
              Follow outcome maturity and market-data reconciliation. A recorded
              result needs valid provenance before supporting a performance
              claim.
            </p>
            <a href="/performance">Verification & outcomes</a>
          </article>
        </div>
      </section>
      <section className="research-feature" id="ask">
        <div className="wrap feature-split">
          <div>
            <p className="eyebrow">A CONNECTED RESEARCH ENVIRONMENT</p>
            <h2>
              From the first filing
              <br />
              to the deeper question.
            </h2>
            <p className="intro">
              Intelligence, Research, the 8-K Scanner, Titan and Calibration
              bring the investigation together.
            </p>
            <ul className="feature-lines">
              <li>
                <strong>SEC intelligence</strong>
                <span>Filing context and source review</span>
              </li>
              <li>
                <strong>Company news</strong>
                <span>Catalyst capture and classification</span>
              </li>
              <li>
                <strong>Historical research</strong>
                <span>Comparable events and recorded outcomes</span>
              </li>
            </ul>
            <Action href="/desktop">Explore desktop research</Action>
          </div>
          <div className="research-detail">
            <p className="eyebrow">WHAT THE SOFTWARE HELPS YOU ASK</p>
            <h3>
              Is this a new catalyst,
              <br />
              or a change to an existing one?
            </h3>
            <dl>
              <div>
                <dt>Original source</dt>
                <dd>Company filing or announcement</dd>
              </div>
              <div>
                <dt>Event context</dt>
                <dd>Type, timing and economic stage</dd>
              </div>
              <div>
                <dt>Research context</dt>
                <dd>Historical matches and their limitations</dd>
              </div>
              <div>
                <dt>Outcome context</dt>
                <dd>Mature, unresolved or incomplete</dd>
              </div>
            </dl>
            <p className="detail-note">
              An analytical workflow, not a fabricated market example.
            </p>
          </div>
        </div>
      </section>
      <section className="section wrap">
        <div className="format-grid">
          <div className="format-title">
            <p className="eyebrow">THE PLATFORM, ACROSS FORMATS</p>
            <h2>
              A research desk.
              <br />A wider perspective.
            </h2>
            <p>
              Explore each format with its actual availability clearly stated.
            </p>
          </div>
          <div className="format-rows">
            <a href="/desktop">
              <div>
                <h3>Desktop research</h3>
                <p>The complete research workspace</p>
              </div>
              <span>Existing software</span>
            </a>
            <a href="/mobile">
              <div>
                <h3>Obtriq mobile</h3>
                <p>
                  Android private integration tested; iOS qualification
                  continues
                </p>
              </div>
              <span>Private testing</span>
            </a>
            <a href="/live">
              <div>
                <h3>Obtriq LIVE</h3>
                <p>Broadcast research presentation</p>
              </div>
              <span>In development</span>
            </a>
          </div>
        </div>
      </section>
      <section className="evidence-section">
        <div className="wrap evidence-split">
          <p className="eyebrow">EVIDENCE & ACCOUNTABILITY</p>
          <div>
            <h2>
              A score should start a question.
              <br />
              Not end the investigation.
            </h2>
            <p className="intro">
              IQ scores and predicted opportunities help organise research. They
              do not establish a validated probability, an investment
              recommendation or a guaranteed return.
            </p>
            <p>
              Databento reconciliation and T+1 review form part of the outcome
              workflow. Eligible records, maturity and source provenance matter.
              No independently validated trading edge is claimed here.
            </p>
            <Action secondary href="/performance">
              How outcomes are reviewed
            </Action>
          </div>
        </div>
      </section>
      <section className="section wrap" id="learn">
        <div className="section-row">
          <Heading
            eyebrow="THE OBTRIQ RESEARCH LIBRARY"
            title="Know what you are looking at."
          />
          <a className="text-link" href="/learn">
            Explore all guides
          </a>
        </div>
        <div className="learning-list">
          {[
            ["SEC FILINGS", "What is an 8-K filing?", "what-is-an-8-k-filing"],
            ["CAPITAL STRUCTURE", "What is dilution?", "what-is-dilution"],
            [
              "RESEARCH DISCIPLINE",
              "Build evidence-based conviction",
              "how-to-build-evidence-based-conviction",
            ],
          ].map(([c, t, s]) => (
            <a href={`/research-library/${s}`} key={s}>
              <span>{c}</span>
              <h3>{t}</h3>
              <span>Read guide</span>
            </a>
          ))}
        </div>
      </section>
      <section className="membership-cta" id="pricing">
        <span id="waitlist" />
        <div className="wrap">
          <div>
            <p className="eyebrow">OBTRIQ MEMBERSHIP</p>
            <h2>
              See what belongs
              <br />
              in your research process.
            </h2>
            <p>Review the platform, access and subscription details.</p>
          </div>
          <div className="actions">
            <Action href="/pricing">Explore membership</Action>
            <Action secondary href="/contact">
              Contact Obtriq
            </Action>
          </div>
        </div>
      </section>
    </Shell>
  );
}
