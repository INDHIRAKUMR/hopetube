"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home", symbol: "⌂" },
  { href: "/about", label: "About", symbol: "◈" },
  { href: "/solutions", label: "Solutions", symbol: "✳" },
  { href: "/work", label: "Work", symbol: "↗" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header premium-header">
      <div className="header-inner premium-header-inner">
        <Link className="wordmark logo-lockup" href="/" aria-label="DOFACLE home">
          <Image src="/DOFACLE_LOGO.png" alt="DOFACLE" width={196} height={54} priority />
        </Link>

        <nav className="desktop-nav premium-nav" aria-label="Main navigation">
          {links.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link key={link.href} href={link.href} aria-current={active ? "page" : undefined}>
                {link.label}
              </Link>
            );
          })}
        </nav>

        <Link className="button button-dark premium-book" href="/contact">
          Book a Demo <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <nav className="mobile-dock" aria-label="Main navigation">
        {links.map((link) => {
          const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={active ? "is-active" : undefined}
            >
              <span className="dock-symbol" aria-hidden="true">{link.symbol}</span>
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
