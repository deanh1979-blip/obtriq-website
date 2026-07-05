import Container from "./ui/Container";
import Card from "./ui/Card";
import FadeIn from "./ui/FadeIn";

export default function AboutSection() {
  return (
    <section className="bg-[#071a3d] text-white">
      <Container className="py-28">
        <FadeIn>
          <p className="text-sm font-semibold tracking-[0.35em] text-blue-300">
            OUR PHILOSOPHY
          </p>

          <h2 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight md:text-6xl">
            Every market leaves evidence.
          </h2>

          <p className="mt-8 max-w-3xl text-xl leading-9 text-slate-300">
            Markets do not repeat perfectly. But behaviour often leaves clues.
            Every filing, announcement, catalyst and price reaction becomes part
            of a larger record.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <Card className="mt-14 border-white/10 bg-white/5 p-8 shadow-none backdrop-blur md:p-12">
            <div className="grid gap-10 lg:grid-cols-3">
              <div>
                <h3 className="text-2xl font-semibold text-white">
                  Capture the event.
                </h3>
                <p className="mt-4 leading-7 text-slate-300">
                  Obtriq collects market-moving information from filings, news,
                  corporate actions and other catalyst sources.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-white">
                  Track the outcome.
                </h3>
                <p className="mt-4 leading-7 text-slate-300">
                  Each event can be measured against what happened afterwards,
                  creating evidence rather than relying on memory.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-white">
                  Research the pattern.
                </h3>
                <p className="mt-4 leading-7 text-slate-300">
                  Users can search, compare and cross-reference historical
                  behaviour to develop their own research process.
                </p>
              </div>
            </div>
          </Card>
        </FadeIn>
      </Container>
    </section>
  );
}