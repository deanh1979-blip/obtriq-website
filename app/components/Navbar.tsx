"use client";
import { useState } from "react";
const links = [
  ["Platform", "/platform"],
  ["Methodology", "/methodology"],
  ["Obtriq LIVE", "/live"],
  ["Learn", "/learn"],
  ["Membership", "/pricing"],
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <nav className="nav wrap" aria-label="Main navigation">
        <a className="brand" href="/" aria-label="Obtriq home">
          <span className="brand-mark">◈</span> OBTRIQ
          <span className="brand-dot">.</span>
        </a>
        <div className="desktop-nav">
          {links.map(([label, url]) => (
            <a key={url} href={url}>
              {label}
            </a>
          ))}
        </div>
        <a className="nav-account" href="/account">
          My account <span aria-hidden="true">↗</span>
        </a>
        <button
          className="menu-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>
      {open && (
        <div id="mobile-nav" className="mobile-nav">
          {links.map(([label, url]) => (
            <a key={url} href={url} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a href="/account">My account</a>
        </div>
      )}
    </header>
  );
}
