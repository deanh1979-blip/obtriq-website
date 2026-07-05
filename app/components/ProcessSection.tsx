import Container from "./ui/Container";
import SectionTitle from "./ui/SectionTitle";
import Card from "./ui/Card";

const items = [
  [
    "Data",
    "Capture SEC filings, news, corporate actions and market catalysts from trusted sources.",
  ],
  [
    "Research",
    "Track outcomes, compare historical reactions and search for repeating catalyst patterns.",
  ],
  [
    "Edge",
    "Use evidence to validate ideas, prepare trades, paper trade setups and build your own process.",
  ],
];

export default function ProcessSection() {
  return (
    <section id="product" className="border-t border-slate-200 bg-white">
      <Container className="py-24">
        <SectionTitle
          badge="HOW OBTRIQ WORKS"
          title="From market events to market intelligence."
          text="Most platforms stop at alerts. Obtriq keeps going. Every event is captured, categorised, tracked and added to a growing evidence database."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {items.map(([title, text]) => (
            <Card key={title} className="bg-[#f8fafc] p-8">
              <h3 className="text-2xl font-semibold text-[#071a3d]">
                {title}
              </h3>
              <p className="mt-4 leading-7 text-slate-600">{text}</p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}