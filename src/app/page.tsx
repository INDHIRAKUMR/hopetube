import { createPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { CapabilityDemo } from "@/components/capability-demo";
import { HeroExperience } from "@/components/hero-experience";
import { ClarityStage } from "@/components/clarity-stage";
import { CapabilityTabs } from "@/components/capability-tabs";
import { Reveal } from "@/components/reveal";

export const metadata = createPageMetadata(
  "DOFACLE — Digital Engineering",
  "Thoughtful digital products, connected workflows and intelligent systems. Designed around what matters.",
  "/"
);

export default function HomePage() {
  return (
    <main id="main-content" className="dofacle-home">
      <Reveal as="section" className="home-hero-v2">
        <HeroExperience />
        <div className="hero-v2-topline">
          <span>DOFACLE / DIGITAL ENGINEERING</span>
          <span>THINK CLEARLY · BUILD WHAT MATTERS</span>
        </div>
        <div className="hero-v2-grid">
          <div className="hero-v2-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> Technology, with intent.</p>
            <h1>Ideas into<br /><em>impact.</em></h1>
            <p className="hero-v2-summary">We connect design, technology and intelligent systems to make ambitious ideas useful.</p>
            <div className="hero-actions">
              <Link className="button button-dark" href="/contact">Start a conversation <span aria-hidden="true">↗</span></Link>
              <Link className="text-link" href="/solutions">Explore capabilities <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </div>
        <div className="hero-v2-bottom"><span>DESIGNED TO MAKE COMPLEXITY FEEL SIMPLE.</span><span>SCROLL TO EXPLORE ↓</span></div>
      </Reveal>

      <Reveal as="section" className="section-wrap clarity-section">
        <div className="section-heading split-heading">
          <div><p className="eyebrow">From complexity to clarity</p><h2>Bring the moving<br /><em>parts together.</em></h2></div>
          <p className="section-aside">Lead generation, follow-ups, enquiries, support and reporting—connected through intelligent automation, with people in control.</p>
        </div>
        <ClarityStage />
      </Reveal>

      <Reveal as="section" className="section-wrap services-section home-capabilities">
        <div className="section-heading split-heading">
          <div><p className="eyebrow">What we bring together</p><h2>One connected<br /><em>way forward.</em></h2></div>
          <p className="section-aside">Five complementary capabilities. Swipe through the glass cards to see how strategy, engineering and automation work together.</p>
        </div>
        <CapabilityTabs />
        <div className="section-end-link"><Link className="text-link" href="/solutions">Explore all capabilities <span aria-hidden="true">↗</span></Link></div>
      </Reveal>

      <Reveal as="section" id="demo" className="demo-section">
        <div className="section-wrap">
          <div className="section-heading split-heading demo-heading">
            <div><p className="eyebrow eyebrow-light">See the approach</p><h2>Make the next step<br /><em>clear.</em></h2></div>
            <p className="section-aside">Choose a challenge and explore a practical way forward.</p>
          </div>
          <CapabilityDemo />
        </div>
      </Reveal>

      <Reveal as="section" className="section-wrap closing-cta">
        <p className="eyebrow">Have something in mind?</p>
        <div className="closing-cta-row"><h2>Let’s make it<br /><em>work better.</em></h2><Link className="button button-dark" href="/contact">Talk to DOFACLE <span aria-hidden="true">↗</span></Link></div>
      </Reveal>
    </main>
  );
}
