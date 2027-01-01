import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";
import { services } from "@/data/services";

export const metadata = createPageMetadata(
  "Solutions",
  "Explore DOFACLE's connected capabilities in digital engineering, AI, automation, growth, data systems and technology strategy.",
  "/solutions"
);

const symbols = ["◈", "✳", "⌁", "◉", "⟡"];
const outcomes = ["Build a better digital experience", "Make work flow intelligently", "Become easier to discover", "See the business clearly", "Choose the right direction"];

export default function SolutionsPage() {
  return (
    <main id="main-content" className="liquid-solutions">
      <section className="liquid-hero">
        <div className="liquid-hero-glow liquid-glow-a" aria-hidden="true" />
        <div className="liquid-hero-glow liquid-glow-b" aria-hidden="true" />
        <div className="liquid-hero-copy">
          <p className="liquid-kicker"><span className="live-pulse" /> DOFACLE / CAPABILITIES</p>
          <h1>Ideas deserve<br />an <span className="liquid-type">intelligent form.</span></h1>
          <p className="liquid-lede">We connect design, engineering and intelligence to turn complex business challenges into clear, useful digital experiences.</p>
          <div className="liquid-hero-actions">
            <a className="liquid-primary" href="#capabilities">Explore capabilities <span>↘</span></a>
            <Link className="liquid-quiet-link" href="/contact">Tell us what you’re solving <span>↗</span></Link>
          </div>
          <div className="liquid-proofline"><span>01 — 05</span><i /> ONE CONNECTED APPROACH</div>
        </div>
        <div className="liquid-object" aria-label="Abstract liquid glass sculpture representing connected technology">
          <div className="liquid-object-halo" />
          <div className="liquid-orbit orbit-a" />
          <div className="liquid-orbit orbit-b" />
          <div className="liquid-glass-sphere sphere-main"><span className="sphere-shine" /><span className="sphere-core">D<span>.</span></span></div>
          <div className="liquid-glass-sphere sphere-small"><span className="sphere-shine" /></div>
          <div className="liquid-glass-sphere sphere-mini"><span className="sphere-shine" /></div>
          <div className="liquid-float-label label-top"><span className="label-dot" /> SYSTEMS CONNECTED</div>
          <div className="liquid-float-label label-bottom">DESIGN × ENGINEERING × AI</div>
          <span className="object-coordinate">11° 34′ N<br />78° 08′ E</span>
        </div>
        <div className="liquid-hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /><span>THOUGHTFUL TECHNOLOGY. USEFUL PROGRESS.</span></div>
      </section>

      <section className="liquid-intro section-wrap" id="capabilities">
        <div><p className="liquid-kicker"><span className="kicker-index">01</span> WHAT WE BRING TOGETHER</p><h2>One challenge.<br /><em>Multiple possibilities.</em></h2></div>
        <p>Real problems rarely fit into a single category. Explore each capability, or combine them into a solution shaped around the way your business works.</p>
      </section>

      <section className="liquid-capability-grid section-wrap" aria-label="DOFACLE capabilities">
        {services.map((service, index) => (
          <article className={`liquid-capability-card capability-${index + 1}`} key={service.slug}>
            <div className="capability-card-top"><span className="capability-index">{service.number} / 05</span><span className="capability-symbol" aria-hidden="true">{symbols[index]}</span></div>
            <p className="capability-eyebrow">{service.eyebrow}</p>
            <h3>{service.title}</h3>
            <p className="capability-summary">{service.summary}</p>
            <div className="capability-outcome"><span>THE OPPORTUNITY</span><strong>{outcomes[index]}</strong></div>
            <div className="capability-card-bottom"><span>{service.capabilities.length} areas of capability</span><Link href={`/solutions/${service.slug}`} aria-label={`Explore ${service.title}`}>Explore <span aria-hidden="true">↗</span></Link></div>
            <div className="card-specular" aria-hidden="true" />
          </article>
        ))}
      </section>

      <section className="liquid-method">
        <div className="section-wrap liquid-method-inner">
          <div><p className="liquid-kicker"><span className="kicker-index">02</span> NOT A ONE-SIZE-FITS-ALL PROCESS</p><h2>Start with the<br /><em>real problem.</em></h2></div>
          <div className="liquid-method-steps">
            <div><span>01</span><p><strong>Understand</strong>What is happening today, and what needs to change?</p></div>
            <div><span>02</span><p><strong>Shape</strong>Find the right mix of design, technology and people.</p></div>
            <div><span>03</span><p><strong>Make it real</strong>Build, test and improve around measurable outcomes.</p></div>
          </div>
        </div>
      </section>

      <section className="liquid-contact section-wrap">
        <div className="liquid-contact-panel">
          <div className="contact-orb" aria-hidden="true"><span>↗</span></div>
          <p className="liquid-kicker">HAVE A CHALLENGE IN MIND?</p>
          <h2>Let’s make something<br /><em>meaningfully better.</em></h2>
          <p>Tell us what isn’t working. We’ll help you find a thoughtful way forward.</p>
          <Link className="liquid-primary" href="/contact">Start a conversation <span>↗</span></Link>
          <span className="contact-panel-index">DOFACLE® — DIGITAL ENGINEERING</span>
        </div>
      </section>
    </main>
  );
}
