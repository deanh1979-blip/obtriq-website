import Image from "next/image";

const overlays = [
  ["424", "Events captured", "top-6 left-6"],
  ["328", "Outcomes resolved", "bottom-6 left-6"],
  ["50%", "Resolved win rate", "bottom-6 right-6"],
];

export default function HeroScreenshot() {
  return (
    <div className="group relative rounded-[2rem] border border-slate-200 bg-white/80 p-3 shadow-2xl shadow-slate-300/60 transition duration-500 hover:-translate-y-1 hover:shadow-blue-950/20">
      <div className="overflow-hidden rounded-[1.4rem] border border-slate-200 bg-slate-100">
        <Image
          src="/screenshots/research.png"
          alt="Obtriq research dashboard"
          width={1400}
          height={900}
          priority
          className="h-auto w-full transition duration-700 group-hover:scale-[1.025]"
        />
      </div>

      {overlays.map(([value, label, position]) => (
        <div
          key={label}
          className={`absolute ${position} hidden rounded-2xl border border-white/70 bg-white/85 px-5 py-4 shadow-xl shadow-slate-900/10 backdrop-blur md:block`}
        >
          <p className="text-2xl font-semibold text-[#071a3d]">{value}</p>
          <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            {label}
          </p>
        </div>
      ))}
    </div>
  );
}