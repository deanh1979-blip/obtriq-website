import Button from "./ui/Button";
import Badge from "./ui/Badge";
import FadeIn from "./ui/FadeIn";

export default function Hero() {
  return (
    <section className="relative border-b border-slate-200">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,#dbeafe,transparent_35%),radial-gradient(circle_at_top_right,#e0f2fe,transparent_30%)]" />

      <div className="mx-auto max-w-7xl px-6 py-24 text-center lg:py-32">
        <FadeIn>
          <div className="mx-auto mb-6 inline-flex items-center gap-3 rounded-full border border-blue-100 bg-white/75 px-4 py-2 text-sm font-semibold text-[#0b2a5b] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Public preview • Research engine in development
          </div>

          <Badge>DATA. RESEARCH. EDGE.</Badge>

          <h1 className="mx-auto mt-6 max-w-5xl text-5xl font-semibold leading-tight tracking-tight text-[#071a3d] md:text-7xl">
            Every market leaves evidence.
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-2xl font-medium text-[#0b2a5b]">
            Discover, track and investigate market-moving events with a research
            engine built for retail traders.
          </p>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Obtriq captures SEC filings, news catalysts and market events,
            tracks what happened afterwards, and turns daily observations into
            searchable market intelligence.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button href="#research">See inside Obtriq</Button>
            <Button variant="secondary" href="#ask">
              Explore patterns
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}