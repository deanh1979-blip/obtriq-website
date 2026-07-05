type BadgeProps = {
  children: React.ReactNode;
};

export default function Badge({ children }: BadgeProps) {
  return (
    <p className="text-sm font-semibold tracking-[0.35em] text-[#2563eb]">
      {children}
    </p>
  );
}