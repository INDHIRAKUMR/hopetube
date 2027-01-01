"use client";

import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/solutions", label: "Solutions" },
  { href: "/work", label: "Work" }
];

export function SiteHeader() {
  return (
    <header className="site-header premium-header">
      <div className="header-inner premium-header-inner">
        <Link className="wordmark logo-lockup" href="/" aria-label="DOFACLE home">
          <Image src="/DOFACLE_LOGO.png" alt="DOFACLE" width={196} height={54} priority />
        </Link>
        <nav className="desktop-nav premium-nav" aria-label="Main navigation">
          {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </nav>
        <Link className="button button-dark premium-book" href="/contact">
          Book a Demo <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <nav className="mobile-dock" aria-label="Main navigation">
        {links.map((link, index) => (
          <Link key={link.href} href={link.href}>
            <span className="dock-symbol" aria-hidden="true">{["⌂", "◈", "✳", "↗"][index]}</span>
            <span>{link.label}</span>
          </Link>
        ))}
      </nav>
    </header>
  );
}
