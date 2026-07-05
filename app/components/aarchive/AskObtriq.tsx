"use client";

import { useState } from "react";
import Container from "./ui/Container";
import SectionTitle from "./ui/SectionTitle";
import Card from "./ui/Card";
import FadeIn from "./ui/FadeIn";

const patterns = {
  Acquisition: ["59", "+12.8%", "68%", "High"],
  "FDA Approval": ["31", "+18.4%", "73%", "High"],
  Offering: ["44", "-6.7%", "24%", "Risk"],
  Partnership: ["76", "+5.1%", "54%", "Review"],
  "Low Float": ["38", "+8.4%", "61%", "Watch"],
};

export default function AskObtriq() {
  const [selected, setSelected] = useState<keyof typeof patterns>("Acquisition");
  const data = patterns[selected];

  return (
    <section id="ask" className="bg-white">
      <Container className="py-28">
        <FadeIn>
          <SectionTitle
            badge="ASK OBTRIQ"
            title="Search the market’s memory."
            text="Explore historical catalyst behaviour and compare how similar events have performed before."
          />
        </FadeIn>

        <FadeIn delay={0.1}>
          <Card className="mt-14 overflow-hidden p-8">
            <div className="flex flex-wrap gap-3">
              {Object.keys(patterns).map((item) => (
                <button
                  key={item}
                  onClick={() => setSelected(item as keyof typeof patterns)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                    selected === item
                      ? "bg-[#0b2a5b] text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-4">
              {[
                ["Historical events", data[0]],
                ["Avg Day 1", data[1]],
                ["Win rate", data[2]],
                ["Signal", data[3]],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-6">
                  <p className="text-sm text-slate-500">{label}</p>
                  <p className="mt-3 text-3xl font-semibold text-[#071a3d]">{value}</p>
                </div>
              ))}
            </div>

            <p className="mt-8 text-sm leading-6 text-slate-500">
              Demo data for website preview. Live research results will be driven by the Obtriq event database.
            </p>
          </Card>
        </FadeIn>
      </Container>
    </section>
  );
}