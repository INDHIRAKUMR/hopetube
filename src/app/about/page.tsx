import { createPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";

export const metadata = createPageMetadata("About", "Learn about the principles behind DOFACLE's technology and digital engineering approach.", "/about");

const values = [
  ["Clarity", "Make the problem, trade-offs, and next step understandable."],
  ["Purpose", "Use technology where it creates meaningful value—not for its own sake."],
  ["Craft", "Care about the details that make digital products useful, accessible, and maintainable."],
  ["Responsibility", "Design with privacy, security, human oversight, and long-term ownership in mind."],
];

export default function AboutPage() {
  return <main id="main-content"><PageIntro eyebrow="About DOFACLE" title={<>Technology with<br/><em>a point of view.</em></>} summary="We believe better digital outcomes start with better questions. DOFACLE brings strategy, experience, and engineering together around the work that matters."/>
    <section className="section-wrap about-statement"><p className="eyebrow">Why we exist</p><h2>Not more technology.<br/>More <em>useful possibility.</em></h2><p>Businesses don’t need complexity for its own sake. They need digital experiences that make work clearer, systems that connect, and technology decisions that move them forward. That is the standard we aim to bring to every engagement.</p></section>
    <section className="values-section"><div className="section-wrap"><p className="eyebrow eyebrow-light">What guides the work</p><h2>Principles, put<br/><em>into practice.</em></h2><div className="values-grid">{values.map(([title,copy],i)=><article key={title}><span>0{i+1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>
    <section className="section-wrap about-approach"><div><p className="eyebrow">How we work</p><h2>First understand.<br/><em>Then engineer.</em></h2></div><div><p>Every meaningful project begins by understanding its users, business context, constraints, and desired outcome. From there, the work can be scoped, tested, and delivered in sensible increments.</p><p>We aim to make decisions visible, keep complexity proportionate, and leave behind systems that can be understood and improved.</p><Link className="button button-dark" href="/solutions">Explore our capabilities <span aria-hidden="true">↗</span></Link></div></section>
  </main>;
}
