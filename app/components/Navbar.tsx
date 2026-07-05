"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Button from "./ui/Button";

const links = [
  ["Product", "#product"],
  ["Research", "#research"],
  ["Ask Obtriq", "#ask"],
  ["Membership", "#pricing"],
  ["Learn", "#learn"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/40 bg-white/75 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#" className="text-2xl font-semibold tracking-[0.35em] text-[#0b2a5b]">
          OBTRIQ
        </a>

        <div className="hidden gap-8 text-sm text-slate-600 md:flex">
          {links.map(([label, href]) => (
            <a key={label} href={href} className="hover:text-[#0b2a5b]">
              {label}
            </a>
          ))}
        </div>

        <div className="hidden md:block">
          <Button href="#waitlist">Early Access</Button>
        </div>

        <button
          className="md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-200 bg-white px-6 py-5 md:hidden">
          <div className="flex flex-col gap-4 text-sm font-medium text-slate-700">
            {links.map(([label, href]) => (
              <a key={label} href={href} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}

            <a
              href="#waitlist"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-[#0b2a5b] px-5 py-3 text-center text-white"
            >
              Early Access
            </a>
          </div>
        </div>
      )}
    </header>
  );
}