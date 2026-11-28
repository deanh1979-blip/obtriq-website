import { canonical } from "../../lib/site";
import type { Metadata } from "next";
import { Shell } from "../components/ResearchSite";
export const metadata: Metadata = {
  title: "Research library",
  alternates: { canonical: canonical("/learn") },
  description:
    "Plain-English guides to SEC filings, catalysts and research discipline.",
};
const guides = [
  ["What is an 8-K filing?", "what-is-an-8-k-filing"],
  ["Why do stocks move on news?", "why-do-stocks-move-on-news"],
  ["SEC filings vs press releases", "sec-filings-vs-press-releases"],
  ["What is dilution?", "what-is-dilution"],
  [
    "What makes a catalyst worth studying?",
    "what-makes-a-catalyst-worth-studying",
  ],
  ["Build evidence-based conviction", "how-to-build-evidence-based-conviction"],
];
export default function Page() {
  return (
    <Shell>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">THE RESEARCH LIBRARY</p>
          <h1>Understand what you are researching.</h1>
          <p className="intro">
            Plain-English guides to filings, catalysts and a disciplined
            research process.
          </p>
        </div>
      </section>
      <div className="article-body wrap">
        <div className="learn-list">
          {guides.map(([t, s]) => (
            <a key={s} href={`/research-library/${s}`}>
              {t}
            </a>
          ))}
        </div>
        <h2>Read with the source in view</h2>
        <p>
          These guides are educational. Check original disclosures and consider
          the limits of every interpretation.
        </p>
      </div>
    </Shell>
  );
}
