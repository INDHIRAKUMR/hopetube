import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/page-intro";
import { getService, services } from "@/data/services";
import { createPageMetadata } from "@/lib/seo";

export function generateStaticParams() { return services.map((service) => ({ slug: service.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const service = getService(slug);
  return service ? createPageMetadata(service.title, service.summary, "/solutions/" + slug) : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const service = getService(slug); if (!service) notFound();
  const related = services.filter((item)=>item.slug!==service.slug).slice(0,2);
  return <main id="main-content">
    <PageIntro eyebrow={`Solutions / ${service.eyebrow}`} title={<>{service.title.split(" ").slice(0,-1).join(" ")}<br/><em>{service.title.split(" ").slice(-1)}</em></>} summary={service.summary} number={service.number}/>
    <section className="service-detail-intro section-wrap"><p className="eyebrow">The opportunity</p><h2>{service.intro}</h2></section>
    <section className="detail-grid-section"><div className="section-wrap detail-grid"><div><p className="eyebrow">Challenges we explore</p><h2>Start with<br/><em>the reality.</em></h2></div><ul className="large-list">{service.challenges.map((item)=><li key={item}>{item}</li>)}</ul></div></section>
    <section className="section-wrap detail-capabilities"><div className="detail-column"><p className="eyebrow">Capabilities</p><h2>What we can bring together.</h2><ul className="check-list">{service.capabilities.map((item)=><li key={item}>{item}</li>)}</ul></div><div className="detail-column"><p className="eyebrow">Potential deliverables</p><h2>What the work may include.</h2><ul className="check-list">{service.deliverables.map((item)=><li key={item}>{item}</li>)}</ul></div></section>
    <section className="process-section"><div className="section-wrap"><p className="eyebrow eyebrow-light">How we approach it</p><h2>From understanding<br/>to <em>useful action.</em></h2><div className="process-grid">{service.approach.map((step,index)=><article key={step}><span>0{index+1}</span><p>{step}</p></article>)}</div></div></section>
    <section className="section-wrap fit-section"><div><p className="eyebrow">A considered fit</p><h2>Right for the<br/><em>right reasons.</em></h2></div><div><p className="fit-copy">{service.fit}</p><p className="eyebrow considerations-label">Things to consider</p><ul className="check-list">{service.considerations.map((item)=><li key={item}>{item}</li>)}</ul><Link className="button button-dark" href="/contact">Discuss this capability <span aria-hidden="true">↗</span></Link></div></section>
    <section className="related-section"><div className="section-wrap"><p className="eyebrow">Related capabilities</p><div className="related-links">{related.map((item)=><Link key={item.slug} href={`/solutions/${item.slug}`}><span>{item.number} / {item.eyebrow}</span><strong>{item.title}</strong><b aria-hidden="true">↗</b></Link>)}</div></div></section>
  </main>;
}
