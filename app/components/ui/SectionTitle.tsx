import Badge from "./Badge";

type SectionTitleProps = {
  badge?: string;
  title: string;
  text?: string;
};

export default function SectionTitle({ badge, title, text }: SectionTitleProps) {
  return (
    <div className="max-w-3xl">
      {badge && <Badge>{badge}</Badge>}

      <h2 className="mt-4 text-4xl font-semibold tracking-tight text-[#071a3d] md:text-5xl">
        {title}
      </h2>

      {text && (
        <p className="mt-6 text-lg leading-8 text-slate-600">
          {text}
        </p>
      )}
    </div>
  );
}