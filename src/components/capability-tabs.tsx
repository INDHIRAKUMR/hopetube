"use client";
import Link from "next/link";
import { services } from "@/data/services";

export function CapabilityTabs() {
  return (
    <div className="capability-tabs capability-swipe">
      <div className="capability-swipe-track" aria-label="Five connected capabilities">
        {services.map((service,index)=>(
          <article className="capability-tab-panel capability-glass-card" key={service.slug}>
            <div className="capability-card-top"><span>{service.number}</span><span>{service.eyebrow}</span></div>
            <h3>{service.title}</h3>
            <p>{service.summary}</p>
            <ul>{service.capabilities.slice(0,3).map(item=><li key={item}>{item}</li>)}</ul>
            <Link className="text-link" href={`/solutions/${service.slug}`}>Explore capability <span aria-hidden="true">↗</span></Link>
          </article>
        ))}
      </div>
      <p className="capability-swipe-hint"><span>←</span> Swipe or scroll to explore all five <span>→</span></p>
    </div>
  );
}
