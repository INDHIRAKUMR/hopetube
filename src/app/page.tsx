import { createPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { CapabilityDemo } from "@/components/capability-demo";
import { HeroExperience } from "@/components/hero-experience";
import { ClarityStage } from "@/components/clarity-stage";
import { CapabilityTabs } from "@/components/capability-tabs";
import { Reveal } from "@/components/reveal";

export const metadata = createPageMetadata("Digital Engineering for What’s Next", "DOFACLE brings product thinking and engineering together across web experiences, AI-enabled workflows, digital growth, and connected business systems.", "/");

const principles = [
  ["01", "Understand the real problem", "Start with people, process, and the outcome that matters."],
  ["02", "Shape the right solution", "Choose an approach that fits the constraints—not the trend."],
  ["03", "Engineer with intent", "Build in clear increments with quality and maintainability in mind."],
  ["04", "Improve with evidence", "Learn from use, measure what matters, and evolve deliberately."],
];

export default function HomePage() {
  return <main id="main-content">
    <Reveal as="section" className="home-hero-v2">
      <div className="hero-v2-topline"><span>INDEPENDENT DIGITAL ENGINEERING</span><span>STRATEGY · EXPERIENCE · ENGINEERING</span></div>
      <div className="hero-v2-grid">
        <div className="hero-v2-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> Technology, with intent.</p>
          <h1>Make the<br/>complex feel<br/><em>possible.</em></h1>
          <p className="hero-v2-summary">We bring strategy, design and engineering together to build digital experiences and intelligent systems that move businesses forward.</p>
          <div className="hero-actions"><Link className="button button-dark" href="/contact">Start a conversation <span aria-hidden="true">↗</span></Link><Link className="text-link" href="/solutions">Explore capabilities <span aria-hidden="true">↗</span></Link></div>
          <div className="hero-v2-proof"><span className="proof-line"/> <span>Clarity first. Technology with purpose.</span></div>
        </div>
        <HeroExperience />
   </div>
      <div className="hero-v2-bottom"><span>BUILT AROUND THE PROBLEM, NOT THE HYPE.</span><span>SCROLL TO EXPLORE ↓</span></div>
    </Reveal>
    <Reveal as="section" className="manifesto-strip"><p>Good technology doesn’t add noise. <strong>It creates room for better work.</strong></p><span>THOUGHTFUL BY DESIGN</span></Reveal>
    <Reveal as="section" className="section-wrap clarity-section">
      <div className="section-heading split-heading">
        <div><p className="eyebrow">From complexity to clarity</p><h2>Bring the moving<br/><em>parts together.</em></h2></div>
        <p className="section-aside">Move the control to see how disconnected tasks become one connected workflow. A simple illustration of how we approach digital engineering.</p>
      </div>
      <ClarityStage />
    </Reveal>
    <Reveal as="section" className="section-wrap method-section">
      <div className="method-heading">
        <div><p className="eyebrow">A considered way forward / 01—04</p><h2>Progress is built<br/><em>in layers.</em></h2></div>
        <p>Every strong digital product starts with a clear reason to exist. We connect the decisions, experience and engineering that turn that reason into something useful.</p>
      </div>
      <div className="method-stack">
        <article className="method-layer method-layer-one">
          <span className="method-layer-index">01</span><div className="method-layer-name"><small>THE FOUNDATION</small><h3>Direction</h3></div><p>Understand the people, the friction and the outcome worth pursuing.</p><span className="method-layer-mark">↗</span>
        </article>
        <article className="method-layer method-layer-two">
          <span className="method-layer-index">02</span><div className="method-layer-name"><small>THE EXPERIENCE</small><h3>Design</h3></div><p>Shape a clear journey that makes complex things feel simple.</p><span className="method-layer-mark">↗</span>
        </article>
        <article className="method-layer method-layer-three">
          <span className="method-layer-index">03</span><div className="method-layer-name"><small>THE SYSTEM</small><h3>Engineering</h3></div><p>Build dependable products, integrations and intelligent workflows.</p><span className="method-layer-mark">↗</span>
        </article>
        <article className="method-layer method-layer-four">
          <span className="method-layer-index">04</span><div className="method-layer-name"><small>THE CONTINUOUS LOOP</small><h3>Evolution</h3></div><p>Learn from real use, improve what matters and keep moving forward.</p><span className="method-layer-mark">↗</span>
        </article>
      </div>
      <div className="method-foot"><span>ONE CONNECTED PROCESS</span><span>FROM FIRST QUESTION TO WHAT’S NEXT <b>↗</b></span></div>
    </Reveal>
    <Reveal as="section" className="section-wrap services-section">
      <div className="section-heading split-heading"><div><p className="eyebrow">Capabilities / 01—05</p><h2>One connected<br/><em>way forward.</em></h2></div><p className="section-aside">From a sharper digital presence to connected operations, we shape the right combination of design and technology around the challenge.</p></div>
      <CapabilityTabs />
      <div className="section-end-link"><Link className="text-link" href="/solutions">Explore all capabilities <span aria-hidden="true">↗</span></Link></div>
    </Reveal>
    <Reveal as="section" className="demo-section"><div className="section-wrap"><div className="section-heading split-heading demo-heading"><div><p className="eyebrow eyebrow-light">Start with the challenge</p><h2>Where could things<br/><em>work better?</em></h2></div><p className="section-aside">Choose a familiar business challenge. See how we frame the opportunity and shape a practical first step.</p></div><CapabilityDemo /></div></Reveal>
    <Reveal as="section" className="section-wrap approach-section">
      <div className="approach-intro"><p className="eyebrow">The DOFACLE approach</p><h2>Better questions.<br/><em>Better outcomes.</em></h2><p>We don’t begin with a tool or a template. We begin by understanding what needs to change, who it needs to work for, and what success should mean.</p><Link className="text-link" href="/about">How we think and work <span aria-hidden="true">↗</span></Link></div>
      <div className="principle-list">{principles.map(([number,title,description])=><article className="principle-row" key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div><span className="principle-mark" aria-hidden="true">↗</span></article>)}</div>
    </Reveal>
    <Reveal as="section" className="work-teaser"><div className="section-wrap work-teaser-inner"><div><p className="eyebrow">Ideas, made tangible</p><h2>See the thinking<br/><em>in motion.</em></h2></div><div className="work-teaser-copy"><p>Explore illustrative experiences and capability concepts. Verified client work will be presented separately, with context and evidence.</p><Link className="button button-outline-light" href="/work">Explore demonstrations <span aria-hidden="true">↗</span></Link></div></div></Reveal>
    <Reveal as="section" className="section-wrap closing-cta"><p className="eyebrow">Your next move</p><div className="closing-cta-row"><h2>Have a challenge<br/>worth <em>solving?</em></h2><Link className="button button-dark" href="/contact">Let’s talk <span aria-hidden="true">↗</span></Link></div><p className="closing-note">Tell us what you’re trying to make possible. We’ll start with the problem.</p></Reveal>
  </main>;
}
