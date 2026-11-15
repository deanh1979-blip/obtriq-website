import type { Metadata } from "next";
import { Shell } from "../components/ResearchSite";
export const metadata: Metadata = { title: "Risk Disclaimer" };
export default function Page() {
  return (
    <Shell>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">LEGAL INFORMATION</p>
          <h1>Risk Disclaimer</h1>
        </div>
      </section>
      <div className="article-body wrap">
        <p>
          Obtriq does not provide financial advice, investment recommendations
          or buy/sell signals. Tools are provided for research and education.
          Markets involve risk, including loss of capital. Historical outcomes
          and IQ scores do not guarantee future results.
        </p>
        <h2>Questions</h2>
        <p>
          Contact <a href="mailto:hello@obtriq.com">hello@obtriq.com</a>.
        </p>
      </div>
    </Shell>
  );
}
