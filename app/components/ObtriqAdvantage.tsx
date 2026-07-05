import {
  Database,
  Search,
  Layers3,
  TrendingUp,
  Clock3,
  ShieldCheck,
} from "lucide-react";

import Container from "./ui/Container";
import FadeIn from "./ui/FadeIn";
import Card from "./ui/Card";

const features = [
  {
    icon: Database,
    title: "Growing Research Database",
    text: "Every captured event contributes to an expanding historical knowledge base.",
  },
  {
    icon: Search,
    title: "Search Everything",
    text: "Find events by ticker, catalyst, sector, keywords or outcome.",
  },
  {
    icon: Layers3,
    title: "Cross Reference",
    text: "Compare catalysts and discover relationships traditional news feeds never reveal.",
  },
  {
    icon: TrendingUp,
    title: "Outcome Tracking",
    text: "Measure how events actually performed instead of relying on memory.",
  },
  {
    icon: Clock3,
    title: "Built For Daily Research",
    text: "Designed to become part of your morning market preparation.",
  },
  {
    icon: ShieldCheck,
    title: "Evidence First",
    text: "Helping traders investigate ideas rather than blindly follow opinions.",
  },
];

export default function ObtriqAdvantage() {
  return (
    <section className="bg-[#071a3d]">
      <Container className="py-28">

        <FadeIn>
          <p className="text-sm font-semibold tracking-[0.35em] text-blue-300">
            THE OBTRIQ ADVANTAGE
          </p>

          <h2 className="mt-5 max-w-4xl text-5xl font-semibold tracking-tight text-white">
            Designed around research,
            <br />
            not hype.
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
            Every feature in Obtriq exists for one reason:
            helping traders build evidence-based conviction.
          </p>
        </FadeIn>

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {features.map((feature) => {

            const Icon = feature.icon;

            return (

              <FadeIn key={feature.title}>

                <Card className="h-full border-white/10 bg-white/5 p-8 shadow-none backdrop-blur">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white">

                    <Icon size={28} />

                  </div>

                  <h3 className="mt-6 text-2xl font-semibold text-white">

                    {feature.title}

                  </h3>

                  <p className="mt-4 leading-7 text-slate-300">

                    {feature.text}

                  </p>

                </Card>

              </FadeIn>

            );

          })}

        </div>

      </Container>
    </section>
  );
}