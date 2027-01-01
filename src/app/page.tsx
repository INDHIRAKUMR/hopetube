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
    <section className="home-hero-v2">
      <div className="hero-v2-topline"><span>INDEPENDENT DIGITAL ENGINEERING</span><span>STRATEGY · EXPERIENCE · ENGINEERING</span></div>
      <div className="hero-v2-grid">
        <div className="hero-v2-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> Technology, with intent.</p>
          <h1>Make the<br/>complex feel<br/><em>possible.</em></h1>
          <p className="hero-v2-summary">We bring strategy, design and engineering together to build digital experiences and intelligent systems that move businesses forward.</p>
          <div className="hero-actions"><Link className="button button-dark" href="/contact">Start a conversation <span aria-hidden="true">↗</span></Link><Link className="text-link" href="/solutions">Explore capabilities <span aria-hidden="true">↗</span></Link></div>
          <div className="hero-v2-proof"><span className="proof-line"/> <span>Clarity first. Technology with purpose.</span></div>
        </div>
        <div className="hero-v2-art" aria-label="Abstract dimensional composition representing connected ideas and systems" role="img">
          <div className="art-stage">
            <div className="art-ring ring-a"/><div className="art-ring ring-b"/><div className="art-ring ring-c"/>
            <div className="art-plane plane-back"/><div className="art-plane plane-front"/>
            <div className="art-glass-orb"><span>D</span></div>
            <div className="art-caption caption-a"><i/> DIGITAL SYSTEMS <b>01</b></div>
            <div className="art-caption caption-b">THOUGHT → FORM <b>↗</b></div>
            <div className="art-coordinate">13° 04′ N<br/>80° 16′ E</div>
          </div>
          <div className="art-index">01 <span>/</span> 05</div>
        </div>
      </div>
      <div className="hero-v2-bottom"><span>BUILT AROUND THE PROBLEM, NOT THE HYPE.</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>
    <section className="manifesto-strip"><p>Good technology doesn’t add noise. <strong>It creates room for better work.</strong></p><span>THOUGHTFUL BY DESIGN</span></section>
    <section className="section-wrap services-section">
      <div className="section-heading split-heading"><div><p className="eyebrow">Capabilities / 01—05</p><h2>One connected<br/><em>way forward.</em></h2></div><p className="section-aside">From a sharper digital presence to connected operations, we shape the right combination of design and technology around the challenge.</p></div>
      <div className="service-list">{services.map((service) => <Link className="service-row" href={"/solutions/" + service.slug} key={service.slug}><span className="service-number">{service.number}</span><span className="service-main"><span className="service-eyebrow">{service.eyebrow}</span><strong>{service.title}</strong></span><span className="service-summary">{service.summary}</span><span className="service-arrow" aria-hidden="true">↗</span></Link>)}</div>
      <div className="section-end-link"><Link className="text-link" href="/solutions">Explore all capabilities <span aria-hidden="true">↗</span></Link></div>
    </section>
    <section className="demo-section"><div className="section-wrap"><div className="section-heading split-heading demo-heading"><div><p className="eyebrow eyebrow-light">Start with the challenge</p><h2>Where could things<br/><em>work better?</em></h2></div><p className="section-aside">Choose a familiar business challenge. See how we frame the opportunity and shape a practical first step.</p></div><CapabilityDemo /></div></section>
    <section className="section-wrap approach-section">
      <div className="approach-intro"><p className="eyebrow">The DOFACLE approach</p><h2>Better questions.<br/><em>Better outcomes.</em></h2><p>We don’t begin with a tool or a template. We begin by understanding what needs to change, who it needs to work for, and what success should mean.</p><Link className="text-link" href="/about">How we think and work <span aria-hidden="true">↗</span></Link></div>
      <div className="principle-list">{principles.map(([number,title,description])=><article className="principle-row" key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div><span className="principle-mark" aria-hidden="true">↗</span></article>)}</div>
    </section>
    <section className="work-teaser"><div className="section-wrap work-teaser-inner"><div><p className="eyebrow">Ideas, made tangible</p><h2>See the thinking<br/><em>in motion.</em></h2></div><div className="work-teaser-copy"><p>Explore illustrative experiences and capability concepts. Verified client work will be presented separately, with context and evidence.</p><Link className="button button-outline-light" href="/work">Explore demonstrations <span aria-hidden="true">↗</span></Link></div></div></section>
    <section className="section-wrap closing-cta"><p className="eyebrow">Your next move</p><div className="closing-cta-row"><h2>Have a challenge<br/>worth <em>solving?</em></h2><Link className="button button-dark" href="/contact">Let’s talk <span aria-hidden="true">↗</span></Link></div><p className="closing-note">Tell us what you’re trying to make possible. We’ll start with the problem.</p></section>
  </main>;
}
