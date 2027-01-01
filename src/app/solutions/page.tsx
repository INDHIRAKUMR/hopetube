import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";
import { services } from "@/data/services";

export const metadata = createPageMetadata(
  "Solutions",
  "Explore DOFACLE's connected capabilities in digital engineering, AI, automation, growth, data systems and technology strategy.",
  "/solutions"
);

const outcomes = ["Build a better digital experience", "Make work flow intelligently", "Become easier to discover", "See the business clearly", "Choose the right direction"];

export default function SolutionsPage() {
  return (
    <main id="main-content">
      <section className="page-intro section-wrap">
        <div className="page-intro-meta"><span className="eyebrow">DOFACLE / Capabilities</span><span className="page-number">01 — 05</span></div>
        <h1>Ideas deserve<br/><em>an intelligent form.</em></h1>
        <p className="page-intro-summary">We connect design, engineering and intelligence to turn complex business challenges into clear, useful digital experiences.</p>
      </section>
      <section className="section-wrap liquid-capability-grid" aria-label="DOFACLE capabilities">
        {services.map((service, index) => (
          <article className={`liquid-capability-card capability-${index + 1}`} key={service.slug}>
            <div className="capability-card-top"><span className="capability-index">{service.number} / 05</span><span className="capability-index">CAPABILITY</span></div>
            <p className="capability-eyebrow">{service.eyebrow}</p>
            <h3>{service.title}</h3>
            <p className="capability-summary">{service.summary}</p>
            <div className="capability-outcome"><span>THE OPPORTUNITY</span><strong>{outcomes[index]}</strong></div>
            <div className="capability-card-bottom"><span>{service.capabilities.length} areas of capability</span><Link href={`/solutions/${service.slug}`}>Explore <span aria-hidden="true">↗</span></Link></div>
          </article>
        ))}
      </section>
      <section className="section-wrap approach-section">
        <div className="approach-intro"><p className="eyebrow">Not a one-size-fits-all process</p><h2>Start with the<br/><em>real problem.</em></h2><p>Real problems rarely fit into a single category. We shape the right mix of people, design and technology around the outcome that matters.</p></div>
        <div className="principle-list">
          {[
            ["01","Understand","What is happening today, and what needs to change?"],
            ["02","Shape","Find the right mix of design, technology and people."],
            ["03","Make it real","Build, test and improve around measurable outcomes."]
          ].map(([n,title,copy])=><article className="principle-row" key={n}><span>{n}</span><div><h3>{title}</h3><p>{copy}</p></div><span className="principle-mark" aria-hidden="true">↗</span></article>)}
        </div>
      </section>
      <section className="section-wrap closing-cta">
        <p className="eyebrow">Have a challenge in mind?</p>
        <div className="closing-cta-row"><h2>Let’s make something<br/><em>meaningfully better.</em></h2><Link className="button button-dark" href="/contact">Start a conversation <span aria-hidden="true">↗</span></Link></div>
        <p className="closing-note">Tell us what isn’t working. We’ll help you find a thoughtful way forward.</p>
      </section>
    </main>
  );
}
