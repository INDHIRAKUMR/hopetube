"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/solutions", label: "Solutions" },
  { href: "/work", label: "Work" },
  { href: "/#demo", label: "Demo" }
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("navigation-open", open);
    return () => document.body.classList.remove("navigation-open");
  }, [open]);

  return (
    <header className="site-header premium-header">
      <div className="header-inner premium-header-inner">
        <Link className="wordmark" href="/" aria-label="DOFACLE home" onClick={() => setOpen(false)}>
          DOFACLE<span>.</span>
        </Link>
        <nav className="desktop-nav premium-nav" aria-label="Main navigation">
          {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </nav>
        <Link className="button button-dark premium-book" href="/contact">
          Book a Demo <span aria-hidden="true">↗</span>
        </Link>
        <button
          className={open ? "menu-toggle premium-menu is-open" : "menu-toggle premium-menu"}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span /><span />
        </button>
      </div>
      <nav
        id="mobile-navigation"
        className={open ? "mobile-nav premium-mobile-nav is-open" : "mobile-nav premium-mobile-nav"}
        aria-label="Mobile navigation"
        hidden={!open}
      >
        {links.map((link) => (
          <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}<span aria-hidden="true">↗</span>
          </Link>
        ))}
        <Link className="mobile-nav-cta" href="/contact" onClick={() => setOpen(false)}>
          Book a Demo <span aria-hidden="true">↗</span>
        </Link>
      </nav>
    </header>
  );
}
