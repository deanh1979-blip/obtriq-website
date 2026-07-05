import Card from "./ui/Card";
import AnimatedNumber from "./ui/AnimatedNumber";

const stats = [
  { label: "Logged events", value: 424 },
  { label: "Resolved outcomes", value: 328 },
  { label: "Avg next-day move", value: 4, prefix: "+", suffix: "%" },
  { label: "Resolved win rate", value: 50, suffix: "%" },
];

const rows = [
  ["Acquisition", "59", "+12.8%", "High"],
  ["Low float", "38", "+8.4%", "Watch"],
  ["Offering", "19", "-6.7%", "Risk"],
  ["Partnership", "10", "+5.1%", "Review"],
];

export default function StatsPanel() {
  return (
    <Card className="p-6 shadow-2xl shadow-slate-300/40">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-500">Research Engine</p>
          <h2 className="text-2xl font-semibold text-[#071a3d]">
            Catalyst intelligence
          </h2>
        </div>
        <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
          Live
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-5"
          >
            <p className="text-sm text-slate-500">{stat.label}</p>
            <p className="mt-2 text-3xl font-semibold text-[#071a3d]">
              <AnimatedNumber
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
              />
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-slate-200">
        <div className="grid grid-cols-4 border-b border-slate-200 bg-slate-50 px-4 py-3 text-xs font-semibold text-slate-500">
          <span>Catalyst</span>
          <span>Count</span>
          <span>Avg Day 1</span>
          <span>Signal</span>
        </div>

        {rows.map((row) => (
          <div key={row[0]} className="grid grid-cols-4 px-4 py-4 text-sm text-slate-700">
            <span>{row[0]}</span>
            <span>{row[1]}</span>
            <span>{row[2]}</span>
            <span className="font-semibold text-[#2563eb]">{row[3]}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}