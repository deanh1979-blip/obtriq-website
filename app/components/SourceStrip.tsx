import Container from "./ui/Container";
import FadeIn from "./ui/FadeIn";

const sources = [
  "SEC",
  "Market News",
  "Business Wire",
  "PR Newswire",
  "Newsfile",
  "NASDAQ",
  "NYSE",
];

export default function SourceStrip() {
  return (
    <section className="border-y border-slate-200 bg-white">
      <Container className="py-10">
        <FadeIn>
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <p className="text-sm font-semibold tracking-[0.3em] text-slate-400">
              MARKET SOURCES & SIGNALS
            </p>

            <div className="flex flex-wrap gap-x-8 gap-y-4 text-sm font-semibold text-slate-500">
              {sources.map((source) => (
                <span key={source}>{source}</span>
              ))}
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}