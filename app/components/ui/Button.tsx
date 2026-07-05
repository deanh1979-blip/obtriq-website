import { ArrowRight } from "lucide-react";

type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  href?: string;
};

export default function Button({
  children,
  variant = "primary",
  href = "#",
}: ButtonProps) {
  const base =
    "group inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5";

  const styles =
    variant === "primary"
      ? "bg-[#0b2a5b] text-white shadow-lg shadow-blue-950/20 hover:shadow-xl"
      : "border border-slate-300 bg-white text-[#0b2a5b] hover:border-[#0b2a5b]";

  return (
    <a href={href} className={`${base} ${styles}`}>
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  );
}