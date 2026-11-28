"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Brand from "./Brand";
const links = [
  ["Platform", "/platform"],
  ["Methodology", "/methodology"],
  ["LIVE", "/live"],
  ["Learn", "/learn"],
  ["Membership", "/pricing"],
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    }
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);
  return (
    <header className="site-header">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <div className="wrap nav">
        <Brand />
        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map(([label, href]) => (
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
          <a href="/pricing" className="button button-small">
            Explore membership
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
