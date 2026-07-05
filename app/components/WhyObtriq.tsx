import { CheckCircle2, XCircle } from "lucide-react";
import Container from "./ui/Container";
import FadeIn from "./ui/FadeIn";

const rows = [
  ["Shows today’s headlines", "Tracks what happened afterwards"],
  ["News disappears into the feed", "Events become searchable research"],
  ["Relies on memory and screenshots", "Builds a structured evidence database"],
  ["Focuses on individual stories", "Cross-references patterns and outcomes"],
  ["Alerts only", "Discovery, research and validation"],
];

export default function WhyObtriq() {
  return (
    <section className="bg-[#f7f9fc]">
      <Container className="py-28">
        <FadeIn>
          <p className="text-sm font-semibold tracking-[0.35em] text-[#2563eb]">
            WHY OBTRIQ
          </p>

          <h2 className="mt-5 max-w-4xl text-5xl font-semibold tracking-tight text-[#071a3d]">
            More than another news feed.
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            Most tools help traders see what just happened. Obtriq is being
            built to help traders investigate what happened next.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="mt-16 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl shadow-slate-200/70">
            <div className="grid grid-cols-2 border-b border-slate-200 bg-slate-50">
              <div className="p-6 text-sm font-semibold tracking-[0.25em] text-slate-500">
                TRADITIONAL FEED
              </div>
              <div className="p-6 text-sm font-semibold tracking-[0.25em] text-[#0b2a5b]">
                OBTRIQ
              </div>
            </div>

            {rows.map(([oldWay, obtriq]) => (
              <div
                key={oldWay}
                className="grid grid-cols-2 border-b border-slate-100 last:border-b-0"
              >
                <div className="flex gap-4 p-6 text-slate-500">
                  <XCircle className="mt-1 h-5 w-5 shrink-0 text-slate-300" />
                  <span>{oldWay}</span>
                </div>

                <div className="flex gap-4 bg-blue-50/40 p-6 font-medium text-[#071a3d]">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#2563eb]" />
                  <span>{obtriq}</span>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}