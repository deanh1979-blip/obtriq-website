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
  ["What is an 8-K filing?", "what-is-an-8-k-filing", "SEC DISCLOSURES", "Understand a company’s current report, its purpose and what to check in the original filing."],
  ["Why do stocks move on news?", "why-do-stocks-move-on-news", "COMPANY CATALYSTS", "Explore why an announcement can change expectations — and why a headline alone is not enough."],
  ["SEC filings vs press releases", "sec-filings-vs-press-releases", "ORIGINAL SOURCES", "Recognise the different roles of regulatory disclosures and company communications."],
  ["What is dilution?", "what-is-dilution", "CAPITAL STRUCTURE", "Understand how financing and changes in share count can affect the research picture."],
  [
    "What makes a catalyst worth studying?",
    "what-makes-a-catalyst-worth-studying",
    "RESEARCH CONTEXT",
    "Look at materiality, timing and economic stage before deciding what deserves a closer investigation.",
  ],
  ["Build evidence-based conviction", "how-to-build-evidence-based-conviction", "RESEARCH DISCIPLINE", "Connect a thesis to its sources, consider alternative explanations and keep the limits in view."],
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
          {guides.map(([t, s, category, description]) => (
            <a className="guide-entry" key={s} href={`/research-library/${s}`}>
              <span className="eyebrow">{category}</span>
              <h2>{t}</h2>
              <p>{description}</p>
              <span className="guide-link">Read guide</span>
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
