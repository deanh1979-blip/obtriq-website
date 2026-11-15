export default function AuthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <main className="min-h-screen bg-[#07111f] px-6 py-16 text-white">
      <div className="mx-auto w-full max-w-md">
        <a href="/" className="mb-10 inline-block text-sm font-semibold tracking-[0.28em]">OBTRIQ</a>
        {children}
      </div>
    </main>
  );
}
