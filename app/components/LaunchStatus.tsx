import { CheckCircle2, CircleDashed } from "lucide-react";
import Container from "./ui/Container";
import FadeIn from "./ui/FadeIn";

const ready = [
  "Obtriq brand secured",
  "Research engine in development",
  "Live catalyst workflow active",
  "Historical outcome tracking underway",
];

const building = [
  "Early access accounts",
  "Live web dashboard",
  "Stripe membership",
  "Research library",
];

export default function LaunchStatus() {
  return (
    <section className="bg-[#f7f9fc]">
      <Container className="py-24">
        <FadeIn>
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/60 md:p-12">
            <p className="text-sm font-semibold tracking-[0.35em] text-[#2563eb]">
              LAUNCH STATUS
            </p>

            <h2 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-[#071a3d] md:text-5xl">
              Obtriq is being built in public preview.
            </h2>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
              The platform is actively evolving as more market events are captured,
              tracked and turned into searchable research.
            </p>

            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="text-xl font-semibold text-[#071a3d]">
                  Already underway
                </h3>

                <div className="mt-5 space-y-4">
                  {ready.map((item) => (
                    <div key={item} className="flex gap-3 text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#2563eb]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-[#071a3d]">
                  Coming next
                </h3>

                <div className="mt-5 space-y-4">
                  {building.map((item) => (
                    <div key={item} className="flex gap-3 text-slate-700">
                      <CircleDashed className="mt-0.5 h-5 w-5 text-slate-400" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}