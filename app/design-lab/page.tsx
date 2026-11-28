import { notFound } from "next/navigation";
import Image from "next/image";
export const metadata = {
  title: "Private design evaluation",
  robots: { index: false, follow: false },
};
export default function Page() {
  if (process.env.OBTRIQ_RELEASE_ENV === "production") notFound();
  return (
    <main className="wrap section">
      <h1>Three internally evaluated directions</h1>
      <div className="concept-grid">
        <section className="concept concept-a">
          <p>RESEARCH DESK / GRAPHITE + BLUE</p>
          <Image
            src="/screenshots/research.png"
            width={1655}
            height={794}
            alt="Existing research software"
          />
          <h2>
            Understand the event.
            <br />
            Research what follows.
          </h2>
          <p>
            A product-led financial research platform. Compact graphite
            workspace, navy identity and blue interaction cues.
          </p>
        </section>
        <section className="concept concept-b">
          <p>ANALYST JOURNAL / NEUTRAL + NAVY RAIL</p>
          <h2>
            Market intelligence.
            <br />A permanent research record.
          </h2>
          <p>
            Editorial hierarchy, a persistent navigation rail and primarily
            light data-led pages. Strong research credibility, less product
            prominence at laptop width.
          </p>
          <Image
            src="/screenshots/ticker.png"
            width={1320}
            height={823}
            alt="Existing ticker software"
          />
        </section>
        <section className="concept concept-c">
          <p>EXCHANGE BULLETIN / MONOCHROME + COBALT</p>
          <nav className="concept-nav">
            <strong>OBTRIQ</strong>
            <span>Filings</span>
            <span>Intelligence</span>
            <span>Research</span>
            <span>Membership</span>
          </nav>
          <Image
            src="/screenshots/discover.png"
            width={1551}
            height={799}
            alt="Existing Obtriq intelligence software in a compact market-publication layout"
          />
          <h2>Company events. Classified.</h2>
          <p>
            Dense masthead, narrow type and a wide source ledger. Strong
            scanning, but can resemble a market-news publisher more than
            research software.
          </p>
          <div className="outcome-flow">
            <span>Filings</span>
            <span>News</span>
            <span>Research</span>
            <span>Outcomes</span>
          </div>
        </section>
      </div>
    </main>
  );
}
