import { createPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { services } from "@/data/services";

export const metadata = createPageMetadata("Solutions", "Explore DOFACLE capabilities across custom web engineering, AI and automation, SEO, business systems, and technology strategy.", "/solutions");

export default function SolutionsPage() {
  return <main id="main-content">
    <PageIntro eyebrow="Solutions / Capabilities" title={<>Technology shaped<br/>around <em>your challenge.</em></>} summary="The right solution is rarely one tool in isolation. Explore the capabilities we bring together to solve real business problems." />
    <section className="section-wrap solutions-index">{services.map((service)=><article className="solution-feature" key={service.slug}><div className="solution-feature-meta"><span>{service.number}</span><span>{service.eyebrow}</span></div><div className="solution-feature-content"><h2>{service.title}</h2><p>{service.summary}</p><ul>{service.capabilities.slice(0,3).map((item)=><li key={item}>{item}</li>)}</ul><Link className="text-link" href={`/solutions/${service.slug}`}>Explore capability <span aria-hidden="true">↗</span></Link></div></article>)}</section>
    <section className="simple-cta"><div className="section-wrap simple-cta-inner"><p className="eyebrow">Not sure where to begin?</p><h2>Start with what<br/><em>isn’t working.</em></h2><Link className="button button-dark" href="/contact">Talk through the challenge <span aria-hidden="true">↗</span></Link></div></section>
  </main>;
}
