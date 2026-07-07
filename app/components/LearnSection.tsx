import Container from "./ui/Container";
import SectionTitle from "./ui/SectionTitle";
import Card from "./ui/Card";
import Button from "./ui/Button";
import FadeIn from "./ui/FadeIn";

const articles = [
  {
    category: "SEC FILINGS",
    title: "What is an 8-K filing?",
    href: "/research-library/what-is-an-8-k-filing",
    text: "A beginner-friendly guide to one of the most important filings traders monitor.",
  },
  {
    category: "CATALYSTS",
    title: "Why do stocks move on news?",
    href: "/research-library/why-do-stocks-move-on-news",
    text: "How filings, contracts, FDA updates, acquisitions and corporate actions can affect price.",
  },
  {
    category: "RESEARCH",
    title: "SEC filings vs press releases",
    href: "/research-library/sec-filings-vs-press-releases",
    text: "Why some events appear in filings, news wires, or both — and why that matters.",
  },
  {
    category: "MARKET STRUCTURE",
    title: "What is dilution?",
    href: "/research-library/what-is-dilution",
    text: "Understand offerings, warrants, ATM facilities and why supply can change a stock reaction.",
  },
  {
    category: "TRADING RESEARCH",
    title: "What makes a catalyst worth studying?",
    href: "/research-library/what-makes-a-catalyst-worth-studying",
    text: "How to think about timing, credibility, source quality, price reaction and historical context.",
  },
  {
    category: "OBTRIQ METHOD",
    title: "How to build evidence-based conviction",
    href: "/research-library/how-to-build-evidence-based-conviction",
    text: "A practical framework for turning market observations into a repeatable research process.",
  },
];

export default function LearnSection() {
  return (
    <section id="learn" className="bg-[#f7f9fc]">
      <Container className="py-28">
        <FadeIn>
          <SectionTitle
            badge="RESEARCH LIBRARY"
            title="Learn how market events become evidence."
            text="Obtriq’s learning centre will explain filings, catalysts, market reactions and research methods in plain English."
          />
        </FadeIn>

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {articles.map((article) => (
            <FadeIn key={article.title}>
              <Card className="h-full p-8 transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
                <p className="text-xs font-semibold tracking-[0.3em] text-[#2563eb]">
                  {article.category}
                </p>

                <h3 className="mt-5 text-2xl font-semibold text-[#071a3d]">
                  {article.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">{article.text}</p>

                <div className="mt-8">
                  <a className="text-sm font-semibold text-[#2563eb]" href={article.href}>
                    Read guide →
                  </a>
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.1}>
          <div className="mt-12">
            <Button variant="secondary" href="#learn">
              View research library
            </Button>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}