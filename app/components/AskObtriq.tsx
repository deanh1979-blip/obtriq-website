"use client";

import { useState } from "react";
import {
  Search,
  TrendingUp,
  Clock,
  BarChart3,
  ShieldAlert,
} from "lucide-react";
import Container from "./ui/Container";
import SectionTitle from "./ui/SectionTitle";
import Card from "./ui/Card";
import FadeIn from "./ui/FadeIn";

const patterns = {
  Acquisition: {
    events: "59",
    dayOne: "+12.8%",
    winRate: "68%",
    peak: "+21.4%",
    time: "4h 20m",
    signal: "High",
    note: "Acquisitions often create stronger price reactions when paired with credible financing, low float, or strategic buyer language.",
  },
  "FDA Approval": {
    events: "31",
    dayOne: "+18.4%",
    winRate: "73%",
    peak: "+31.6%",
    time: "3h 45m",
    signal: "High",
    note: "Biotech catalysts can produce sharp moves, but continuation often depends on market cap, cash runway, and whether approval was expected.",
  },
  Offering: {
    events: "44",
    dayOne: "-6.7%",
    winRate: "24%",
    peak: "+4.2%",
    time: "1h 10m",
    signal: "Risk",
    note: "Offerings frequently change the supply picture. Historical behaviour is often weaker unless the raise is interpreted as strategic or non-dilutive.",
  },
  Partnership: {
    events: "76",
    dayOne: "+5.1%",
    winRate: "54%",
    peak: "+11.8%",
    time: "5h 05m",
    signal: "Review",
    note: "Partnership reactions vary heavily depending on named counterparties, financial terms, exclusivity, and whether revenue impact is clear.",
  },
  "Low Float": {
    events: "38",
    dayOne: "+8.4%",
    winRate: "61%",
    peak: "+19.7%",
    time: "2h 55m",
    signal: "Watch",
    note: "Low float can amplify price movement, but it can also increase reversal risk once volume fades or liquidity thins.",
  },
};

type PatternName = keyof typeof patterns;

const statCards = [
  ["Historical events", "events", BarChart3],
  ["Avg Day 1", "dayOne", TrendingUp],
  ["Win rate", "winRate", TrendingUp],
  ["Avg peak", "peak", BarChart3],
  ["Time to peak", "time", Clock],
  ["Signal", "signal", ShieldAlert],
] as const;

export default function AskObtriq() {
  const [selected, setSelected] = useState<PatternName>("Acquisition");
  const data = patterns[selected];

  return (
    <section id="ask" className="bg-white">
      <Container className="py-28">
        <FadeIn>
          <SectionTitle
            badge="PATTERN EXPLORER"
            title="Search the market’s memory."
            text="Obtriq is being designed so traders can investigate historical catalyst behaviour instead of relying on memory, opinion, or scattered spreadsheets."
          />
        </FadeIn>

        <FadeIn delay={0.1}>
          <Card className="mt-14 overflow-hidden">
            <div className="grid lg:grid-cols-[0.9fr_1.4fr]">
              <div className="border-b border-slate-200 bg-[#f8fafc] p-8 lg:border-b-0 lg:border-r">
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">
                  <Search className="h-5 w-5 text-slate-400" />
                  <span className="text-sm text-slate-500">
                    Search catalyst patterns...
                  </span>
                </div>

                <div className="mt-6 space-y-3">
                  {(Object.keys(patterns) as PatternName[]).map((item) => (
                    <button
                      key={item}
                      onClick={() => setSelected(item)}
                      className={`w-full rounded-2xl px-5 py-4 text-left text-sm font-semibold transition ${
                        selected === item
                          ? "bg-[#0b2a5b] text-white shadow-lg shadow-blue-950/20"
                          : "bg-white text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>

                <p className="mt-8 text-sm leading-6 text-slate-500">
                  This preview uses sample website data. The live version will
                  query the Obtriq research database.
                </p>
              </div>

              <div className="p-8">
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                  <div>
                    <p className="text-sm font-semibold tracking-[0.35em] text-[#2563eb]">
                      SELECTED PATTERN
                    </p>
                    <h3 className="mt-3 text-4xl font-semibold tracking-tight text-[#071a3d]">
                      {selected}
                    </h3>
                  </div>

                  <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-[#2563eb]">
                    {data.signal}
                  </span>
                </div>

                <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {statCards.map(([label, key, Icon]) => (
                    <div
                      key={label}
                      className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-5"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-slate-500">{label}</p>
                        <Icon className="h-4 w-4 text-[#2563eb]" />
                      </div>
                      <p className="mt-3 text-3xl font-semibold text-[#071a3d]">
                        {data[key]}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-2xl border border-blue-100 bg-blue-50/60 p-6">
                  <p className="text-sm font-semibold text-[#0b2a5b]">
                    Research interpretation
                  </p>
                  <p className="mt-3 leading-7 text-slate-600">{data.note}</p>
                </div>
              </div>
            </div>
          </Card>
        </FadeIn>
      </Container>
    </section>
  );
}