import Image from "next/image";
import Container from "./ui/Container";
import FadeIn from "./ui/FadeIn";

const showcases = [
  {
    label: "RESEARCH DASHBOARD",
    title: "Every market event becomes evidence.",
    text: "Logged catalysts are stored, tracked and measured so users can study what happened after the event, not just what was announced.",
    image: "/screenshots/research.png",
  },
  {
    label: "MORNING DISCOVERY",
    title: "Find today’s catalysts before they disappear into the noise.",
    text: "Filter live SEC filings, news and market events by price, source, catalyst type and research relevance.",
    image: "/screenshots/discover.png",
  },
  {
    label: "TICKER INVESTIGATION",
    title: "Research the story behind the move.",
    text: "Search a ticker, review saved catalyst history, compare outcomes and look for repeated behaviour.",
    image: "/screenshots/ticker.png",
  },
];

export default function ScreenshotShowcase() {
  return (
    <section id="research" className="bg-[#f7f9fc]">
      <Container className="py-28">
        <FadeIn>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold tracking-[0.35em] text-[#2563eb]">
              INSIDE OBTRIQ
            </p>

            <h2 className="mt-5 text-4xl font-semibold tracking-tight text-[#071a3d] md:text-6xl">
              Built around evidence, not noise.
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Most tools show today’s alert. Obtriq keeps the record, tracks the
              outcome and turns market events into research.
            </p>
          </div>
        </FadeIn>

        <div className="mt-24 space-y-32">
          {showcases.map((item) => (
            <FadeIn key={item.title}>
              <div>
                <div className="mx-auto max-w-4xl text-center">
                  <p className="text-sm font-semibold tracking-[0.35em] text-[#2563eb]">
                    {item.label}
                  </p>

                  <h3 className="mt-5 text-4xl font-semibold tracking-tight text-[#071a3d] md:text-5xl">
                    {item.title}
                  </h3>

                  <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
                    {item.text}
                  </p>
                </div>

                <div className="mt-12 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl shadow-slate-300/50">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={1800}
                    height={900}
                    className="block h-auto w-full"
                  />
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}