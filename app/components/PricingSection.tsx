import Container from "./ui/Container";
import SectionTitle from "./ui/SectionTitle";
import Button from "./ui/Button";
import Card from "./ui/Card";
import FadeIn from "./ui/FadeIn";

const features = [
  "Live catalyst discovery",
  "SEC filing monitoring",
  "Stock news research feed",
  "Historical catalyst database",
  "Outcome tracking",
  "Pattern discovery",
  "Confluence scoring",
  "Cancel anytime",
];

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-white">
      <Container className="py-28">
        <FadeIn>
          <SectionTitle
            badge="MEMBERSHIP"
            title="Serious market research, without institutional pricing."
            text="Obtriq is being built for retail traders who want useful market intelligence, historical context and evidence-based research tools at an accessible monthly price."
          />
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="mt-16 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <Card className="bg-[#f8fafc] p-8 md:p-10">
              <h3 className="text-2xl font-semibold text-[#071a3d]">
                Built for early adopters.
              </h3>

              <p className="mt-5 leading-7 text-slate-600">
                Obtriq is in active development. Early members get access to the
                platform as the research engine grows, new features are added and
                the historical database becomes more valuable.
              </p>

              <div className="mt-8 space-y-4 text-sm text-slate-700">
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  No long-term contract.
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  No broker connection required.
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-5">
                  Built around research, not buy/sell signals.
                </div>
              </div>
            </Card>

            <Card className="relative overflow-hidden p-8 md:p-10">
              <div className="absolute right-6 top-6 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#2563eb]">
                Launch membership
              </div>

              <p className="text-sm font-semibold tracking-[0.3em] text-[#2563eb]">
                OBTRIQ PRO
              </p>

              <div className="mt-6 flex items-end gap-2">
                <span className="text-6xl font-semibold tracking-tight text-[#071a3d]">
                  £10
                </span>
                <span className="pb-2 text-slate-500">/ month</span>
              </div>

              <p className="mt-5 leading-7 text-slate-600">
                Full platform access during the launch phase. Cancel anytime.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3 text-sm text-slate-700"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#2563eb]" />
                    {feature}
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <Button href="#waitlist">Request early access</Button>
              </div>
            </Card>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}