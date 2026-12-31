import React from "react";
import Link from "next/link";

type Block = Record<string, unknown>;

function safeHref(value: unknown): string | null {
  if (typeof value !== "string" || value.length > 500) return null;
  if (value.startsWith("/") && !value.startsWith("//")) return value;
  if (/^https:\/\//i.test(value)) return value;
  return null;
}

export function ContentBlocks({ body }: { body: Record<string, unknown> }) {
  const sections = Array.isArray(body.sections) ? body.sections.slice(0, 60) : [];
  return <div className="cms-blocks">{sections.map((raw, index) => {
    if (!raw || typeof raw !== "object") return null;
    const block = raw as Block;
    const type = block.type;
    if (type === "heading" && typeof block.text === "string") {
      return block.level === 3
        ? <h3 key={index}>{block.text.slice(0, 180)}</h3>
        : <h2 key={index}>{block.text.slice(0, 180)}</h2>;
    }
    if (type === "paragraph" && typeof block.text === "string") return <p key={index}>{block.text.slice(0, 5000)}</p>;
    if (type === "list" && Array.isArray(block.items)) {
      const items = block.items.filter((item): item is string => typeof item === "string").slice(0, 30);
      return <ul key={index}>{items.map((item, itemIndex)=><li key={itemIndex}>{item.slice(0,500)}</li>)}</ul>;
    }
    if (type === "callout" && typeof block.text === "string") {
      return <aside className="cms-callout" key={index}>{typeof block.title === "string" ? <strong>{block.title.slice(0,160)}</strong> : null}<p>{block.text.slice(0,2000)}</p></aside>;
    }
    if (type === "cta" && typeof block.label === "string") {
      const href = safeHref(block.href);
      if (!href) return null;
      const label = block.label.slice(0,100);
      return href.startsWith("/") ? <p key={index}><Link className="button button-dark" href={href}>{label} <span aria-hidden="true">↗</span></Link></p> : <p key={index}><a className="button button-dark" href={href} target="_blank" rel="noopener noreferrer">{label} <span aria-hidden="true">↗</span></a></p>;
    }
    return null;
  })}</div>;
}
