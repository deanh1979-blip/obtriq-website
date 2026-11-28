"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Brand from "./Brand";
import { ChevronDown } from "lucide-react";
const links = [
  ["Platform", "/platform"],
  ["Methodology", "/methodology"],
  ["Obtriq LIVE", "/live"],
  ["Performance", "/performance"],
  ["Learn", "/learn"],
  ["Pricing", "/pricing"],
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const platform = useRef<HTMLDetailsElement>(null);
  const path = usePathname();
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (platform.current?.open) {
          platform.current.open = false;
          platform.current.querySelector("summary")?.focus();
        } else if (open) {
          setOpen(false);
          button.current?.focus();
        }
      }
    }
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [open]);
  return (
    <header className="site-header">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <div className="wrap nav">
        <Brand />
        <nav className="desktop-nav" aria-label="Primary navigation">
          <details className="nav-dropdown" ref={platform}>
            <summary>Platform <ChevronDown aria-hidden="true" /></summary>
            <div className="nav-dropdown-menu">
              <a href="/platform">Platform overview</a>
              <a href="/desktop">Obtriq Desktop</a>
              <a href="/mobile">Obtriq Mobile</a>
              <a href="/downloads">Software & downloads</a>
              <a href="/roadmap">Current availability</a>
            </div>
          </details>
          {links.filter(([,href])=>href!=="/platform").map(([label, href]) => (
            <a
              aria-current={path === href ? "page" : undefined}
              key={href}
              href={href}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-access">
          <a href="/login">Sign in</a>
          <a href="/register" className="button button-small">
            Get started
          </a>
        </div>
        <button
          ref={button}
          className="menu-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav
          className="mobile-nav"
          id="mobile-nav"
          aria-label="Mobile navigation"
        >
          {[...links, ["Downloads", "/downloads"], ["Sign in", "/login"]].map(
            ([t, h]) => (
              <a key={h} href={h} onClick={() => setOpen(false)}>
                {t}
              </a>
            ),
          )}
        </nav>
      )}
    </header>
  );
}
