import {
  FileText,
  Database,
  LineChart,
  Search,
 BrainCircuit,
} from "lucide-react";

import Container from "./ui/Container";
import FadeIn from "./ui/FadeIn";

const steps = [
  {
    icon: FileText,
    title: "Capture",
    text: "SEC filings, news and market events are automatically collected.",
  },
  {
    icon: Database,
    title: "Store",
    text: "Every catalyst is tagged, categorised and saved permanently.",
  },
  {
    icon: LineChart,
    title: "Track",
    text: "Price action and outcomes are monitored over the following days.",
  },
  {
    icon: Search,
    title: "Research",
    text: "Search historical events, compare setups and investigate patterns.",
  },
  {
    icon: BrainCircuit,
    title: "Edge",
    text: "Build evidence-based conviction instead of relying on memory.",
  },
];

export default function ResearchFlow() {
  return (
    <section className="bg-white">
      <Container className="py-28">

        <FadeIn>
          <p className="text-sm font-semibold tracking-[0.35em] text-[#2563eb]">
            RESEARCH IN ACTION
          </p>

          <h2 className="mt-5 text-5xl font-semibold tracking-tight text-[#071a3d]">
            Every market event follows a journey.
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Obtriq doesn&apos;t stop when a headline appears. Every event is captured,
            stored, tracked and transformed into long-term research.
          </p>
        </FadeIn>

        <div className="relative mt-20">

          <div className="absolute left-0 right-0 top-10 hidden border-t border-dashed border-slate-300 lg:block" />

          <div className="grid gap-8 lg:grid-cols-5">

            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <FadeIn key={step.title}>
                  <div className="relative text-center">

                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#0b2a5b] text-white shadow-xl">
                      <Icon size={34} />
                    </div>

                    <h3 className="mt-8 text-2xl font-semibold text-[#071a3d]">
                      {step.title}
                    </h3>

                    <p className="mt-4 leading-7 text-slate-600">
                      {step.text}
                    </p>

                  </div>
                </FadeIn>
              );
            })}

          </div>

        </div>

      </Container>
    </section>
  );
}
