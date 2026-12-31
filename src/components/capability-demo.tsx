"use client";

import { useState } from "react";

const paths = [
  {
    label: "A repetitive process",
    title: "Make the hand-off clearer.",
    copy: "Map the steps, identify repeatable decisions, then automate only the parts that are safe and measurable.",
    steps: ["Understand the current workflow", "Identify rules, exceptions, and owners", "Prototype a controlled automation"],
    tag: "Workflow design"
  },
  {
    label: "A disconnected customer journey",
    title: "Connect the experience.",
    copy: "Bring the right information and actions together so a customer can move forward without unnecessary friction.",
    steps: ["Understand the user's next action", "Connect the required systems", "Test the journey across devices"],
    tag: "Digital experience"
  },
  {
    label: "Information is hard to find",
    title: "Turn information into action.",
    copy: "Structure useful knowledge, define access boundaries, and design an interface that helps people find what they need.",
    steps: ["Identify trusted information sources", "Define access and review rules", "Design a useful search or assistant experience"],
    tag: "Information systems"
  }
];

export function CapabilityDemo() {
  const [active, setActive] = useState(0);
  const selected = paths[active];

  return (
    <div className="demo-shell">
      <div className="demo-sidebar">
        <p className="eyebrow">A simple way to start</p>
        <h3>What needs to work better?</h3>
        <div className="demo-options" role="group" aria-label="Choose a business challenge">
          {paths.map((item, index) => (
            <button
              className={active === index ? "demo-option is-active" : "demo-option"}
              key={item.label}
              type="button"
              aria-pressed={active === index}
              onClick={() => setActive(index)}
            >
              <span className="demo-option-number">0{index + 1}</span>
              <span>{item.label}</span>
              <span aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
      </div>
      <div className="demo-result" aria-live="polite">
        <div className="demo-result-top"><span className="demo-status-dot" /> Illustrative direction <span className="demo-tag">{selected.tag}</span></div>
        <h3>{selected.title}</h3>
        <p>{selected.copy}</p>
        <ol className="demo-steps">
          {selected.steps.map((step, index) => <li key={step}><span>0{index + 1}</span>{step}</li>)}
        </ol>
        <p className="demo-disclaimer">An example of how DOFACLE frames a challenge—not a client result or a deployed product.</p>
      </div>
    </div>
  );
}
