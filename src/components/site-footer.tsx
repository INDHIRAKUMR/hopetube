import Link from "next/link";

const solutionLinks = [
  ["Web engineering", "/solutions/web-engineering"],
  ["AI & automation", "/solutions/ai-automation"],
  ["SEO & digital growth", "/solutions/seo-digital-growth"],
  ["Data & business systems", "/solutions/data-business-systems"],
  ["Technology strategy", "/solutions/technology-strategy"],
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="wordmark wordmark-light" href="/">DOFACLE<span>.</span></Link>
          <p>Digital engineering for what’s next.</p>
          <p className="footer-note">Thoughtful technology. Useful progress.</p>
        </div>
        <div className="footer-column">
          <p className="footer-label">Explore</p>
          {solutionLinks.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </div>
        <div className="footer-column">
          <p className="footer-label">Company</p>
          <Link href="/work">Work & demonstrations</Link>
          <Link href="/about">About DOFACLE</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div className="footer-column">
          <p className="footer-label">Information</p>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} DOFACLE. All rights reserved.</span>
        <span>Built around the problem, not the hype.</span>
      </div>
    </footer>
  );
}
