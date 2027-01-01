"use client";
import Link from "next/link";
import { useState } from "react";
import { services } from "@/data/services";

export function CapabilityTabs() {
  const [active, setActive] = useState(0);
  const service = services[active];
  return (
    <div className="capability-tabs">
      <div className="capability-tab-list" role="group" aria-label="Choose a capability">
        {services.map((item, index) => (
          <button key={item.slug} type="button" aria-pressed={index === active}
            onClick={() => setActive(index)}>
            <span>{item.number}</span>{item.title}
          </button>
        ))}
      </div>
      <div className="capability-tab-panel glass" key={service.slug} aria-live="polite">
        <p className="eyebrow">{service.eyebrow}</p>
        <h3>{service.summary}</h3>
        <ul>{service.capabilities.map((item) => <li key={item}>{item}</li>)}</ul>
        <Link className="button button-dark" href={`/solutions/${service.slug}`}>
          Explore {service.title} <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </div>
  );
}
