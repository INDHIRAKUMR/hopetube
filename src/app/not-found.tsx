import Link from "next/link";

export default function NotFound() {
  return <main id="main-content" className="not-found"><p className="eyebrow">404 / Not found</p><h1>This page took<br/><em>a different route.</em></h1><p>The page may have moved or the address may be incorrect.</p><Link className="button button-dark" href="/">Return home <span aria-hidden="true">↗</span></Link></main>;
}
