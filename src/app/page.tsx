import { createPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { CapabilityDemo } from "@/components/capability-demo";
import { services } from "@/data/services";

export const metadata = createPageMetadata("Digital Engineering for What’s Next", "DOFACLE brings product thinking and engineering together across web experiences, AI-enabled workflows, digital growth, and connected business systems.", "/");

const principles = [
  ["01", "Understand the real problem", "Start with people, process, and the outcome that matters."],
  ["02", "Shape the right solution", "Choose an approach that fits the constraints—not the trend."],
  ["03", "Engineer with intent", "Build in clear increments with quality and maintainability in mind."],
  ["04", "Improve with evidence", "Learn from use, measure what matters, and evolve deliberately."],
];

export default function HomePage() {
  return <main id="main-content">
    <section className="home-hero">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-line" /> Independent digital engineering</p>
        <h1>Make your next move <em>intelligent.</em></h1>
        <p className="hero-summary">We engineer digital experiences that make businesses more intelligent, capable and competitive—from purposeful web products to connected AI-powered systems.</p>
        <div className="hero-actions"><Link className="button button-lime" href="/contact">Discuss a project <span aria-hidden="true">↗</span></Link><Link className="text-link" href="/solutions">Explore what we do <span aria-hidden="true">↗</span></Link></div>
        <div className="hero-footnote"><span className="hero-footnote-mark">D/</span><span>Clarity first. Technology with purpose.</span></div>
      </div>
      <div className="hero-visual" aria-label="Abstract illustration of connected digital systems" role="img">
        <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" /><div className="visual-cross cross-one" /><div className="visual-cross cross-two" />
        <div className="visual-core"><span>DO</span><small>ENGINEERED<br/>TO EVOLVE</small></div>
        <div className="visual-note note-one"><span className="note-dot" /> HUMAN × TECHNOLOGY</div><div className="visual-note note-two">THINK FORWARD <span>↗</span></div><div className="visual-index">01 — 05<br/>CAPABILITIES</div>
      </div>
      <div className="hero-side-label">STRATEGY&nbsp; / &nbsp;EXPERIENCE&nbsp; / &nbsp;ENGINEERING</div>
    </section>
    <section className="signal-strip"><p>Technology should do more than keep up. <strong>It should open up better ways forward.</strong></p><span>CLARITY&nbsp; · &nbsp;CAPABILITY&nbsp; · &nbsp;MOMENTUM</span></section>
    <section className="section-wrap services-section">
      <div className="section-heading split-heading"><div><p className="eyebrow">What we bring together</p><h2>Complex challenges.<br/><em>Useful progress.</em></h2></div><p className="section-aside">One connected approach across digital experience, intelligent systems, and the foundations that help businesses grow.</p></div>
      <div className="service-list">{services.map((service) => <Link className="service-row" href={`/solutions/${service.slug}`} key={service.slug}><span className="service-number">{service.number}</span><span className="service-main"><span className="service-eyebrow">{service.eyebrow}</span><strong>{service.title}</strong></span><span className="service-summary">{service.summary}</span><span className="service-arrow" aria-hidden="true">↗</span></Link>)}</div>
      <div className="section-end-link"><Link className="text-link" href="/solutions">Explore all solutions <span aria-hidden="true">↗</span></Link></div>
    </section>
    <section className="demo-section"><div className="section-wrap"><div className="section-heading split-heading demo-heading"><div><p className="eyebrow eyebrow-light">Start with the challenge</p><h2>Where could things<br/><em>work better?</em></h2></div><p className="section-aside">Choose a familiar business challenge to see how we begin shaping a practical direction. This is an illustrative interaction, not a deployed client solution.</p></div><CapabilityDemo /></div></section>
    <section className="section-wrap approach-section">
      <div className="approach-intro"><p className="eyebrow">A considered approach</p><h2>Good technology<br/>starts with the <em>right question.</em></h2><p>We don’t begin with a tool or a template. We begin by understanding what needs to change, who it needs to work for, and what success should mean.</p><Link className="text-link" href="/about">How we think and work <span aria-hidden="true">↗</span></Link></div>
      <div className="principle-list">{principles.map(([number,title,description])=><article className="principle-row" key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div><span className="principle-mark" aria-hidden="true">↗</span></article>)}</div>
    </section>
    <section className="work-teaser"><div className="section-wrap work-teaser-inner"><div><p className="eyebrow">Show the thinking</p><h2>Useful ideas deserve<br/><em>clear demonstrations.</em></h2></div><div className="work-teaser-copy"><p>Explore illustrative experiences and capability concepts. As verified client work becomes available and approved for publication, it will be presented separately with its context and evidence.</p><Link className="button button-outline-light" href="/work">Explore demonstrations <span aria-hidden="true">↗</span></Link></div></div></section>
    <section className="closing-cta section-wrap"><p className="eyebrow">The next step starts here</p><div className="closing-cta-row"><h2>Have a challenge<br/>worth <em>solving?</em></h2><Link className="button button-lime" href="/contact">Start a conversation <span aria-hidden="true">↗</span></Link></div><p className="closing-note">Tell us what you're trying to make possible. We'll start with the problem.</p></section>
  </main>;
}
