"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

type FlowNode = {
  label: string;
  detail: string;
  start: [number, number];
  controlA: [number, number];
  controlB: [number, number];
  end: [number, number];
  hub: [number, number];
};

// Every endpoint is a deliberate layout anchor. Nodes finish on a clear
// perimeter around the hub, so their cards never collide with the glass core.
const nodes: FlowNode[] = [
  { label: "New enquiry", detail: "CUSTOMER", start: [17, 18], controlA: [2, 18], controlB: [5, 28], end: [22, 31], hub: [38, 42] },
  { label: "Customer data", detail: "INFORMATION", start: [83, 18], controlA: [98, 18], controlB: [95, 28], end: [78, 31], hub: [62, 42] },
  { label: "Team updates", detail: "OPERATIONS", start: [17, 82], controlA: [2, 82], controlB: [5, 72], end: [22, 69], hub: [38, 58] },
  { label: "Approvals", detail: "DECISIONS", start: [83, 82], controlA: [98, 82], controlB: [95, 72], end: [78, 69], hub: [62, 58] },
  { label: "Payments", detail: "TRANSACTIONS", start: [50, 7], controlA: [38, 0], controlB: [50, 5], end: [50, 16], hub: [50, 37] },
  { label: "Reporting", detail: "INSIGHT", start: [50, 93], controlA: [62, 100], controlB: [50, 95], end: [50, 84], hub: [50, 63] }
];

function pointAt(n: FlowNode, t: number): [number, number] {
  const [x0, y0] = n.start, [x1, y1] = n.controlA, [x2, y2] = n.controlB, [x3, y3] = n.end;
  const u = 1 - t;
  return [
    u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3,
    u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3
  ];
}

function pathFor(n: FlowNode) {
  const [x0, y0] = n.start, [x1, y1] = n.controlA, [x2, y2] = n.controlB, [x3, y3] = n.end;
  return `M ${x0} ${y0} C ${x1} ${y1}, ${x2} ${y2}, ${x3} ${y3}`;
}

function hubPathFor(n: FlowNode) {
  return `M ${n.end[0]} ${n.end[1]} Q 50 50 ${n.hub[0]} ${n.hub[1]}`;
}

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

const ease = (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export function ClarityStage() {
  const [progress, setProgress] = useState(0);
  const [playing, setPlaying] = useState(true);
  const frame = useRef<number | null>(null);
  const resumeFrom = useRef(progress);

  useEffect(() => {
    if (!playing) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      setPlaying(false);
      return;
    }

    let start = 0;
    const initial = resumeFrom.current;
    const tick = (time: number) => {
      if (!start) start = time;
      const totalElapsed = time - start;
      const cycleIndex = Math.floor(totalElapsed / 7800);
      const elapsed = totalElapsed % 7800;
      const cycleStart = cycleIndex === 0 ? initial : 0;
      let next = 0;
      if (elapsed < 2200) {
        next = cycleStart + (1 - cycleStart) * ease(elapsed / 2200);
      } else if (elapsed < 3300) {
        next = 1;
      } else if (elapsed < 5900) {
        next = 1 - ease((elapsed - 3300) / 2600);
      } else {
        next = 0;
      }
      setProgress(next);
      frame.current = requestAnimationFrame(tick);
    };

    frame.current = requestAnimationFrame(tick);
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      frame.current = null;
    };
  }, [playing]);

  const changeProgress = (value: number) => {
    resumeFrom.current = value;
    setPlaying(false);
    setProgress(value);
  };

  return (
    <figure className="clarity-stage liquid-stage" style={{ "--progress": progress } as CSSProperties}>
      <div className="clarity-stage-topline">
        <span><i /> A CONNECTED WORKFLOW</span>
        <span className="clarity-stage-hint">SIX INPUTS · ONE CONNECTED FLOW <b>↘</b></span>
        <span className="clarity-stage-live">LIVE SYSTEM VIEW <b>●</b></span>
      </div>
      <div className="clarity-stage-field">
        <div className="clarity-stage-glow" />
        <svg className="clarity-connections" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="clarity-flow-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a6d9bd" />
              <stop offset="52%" stopColor="#69b89b" />
              <stop offset="100%" stopColor="#a8d9cf" />
            </linearGradient>
          </defs>
          {nodes.map((node, index) => {
            const nodeProgress = clamp01((progress - index * 0.055) / (1 - index * 0.055));
            return (
              <g key={node.label}>
                <path className="clarity-flow-track" d={pathFor(node)} />
                <path className="clarity-flow-active" d={pathFor(node)} pathLength="100" style={{ strokeDashoffset: 100 - nodeProgress * 100 }} />
                <path className="clarity-hub-link-track" d={hubPathFor(node)} />
                <path className="clarity-hub-link clarity-hub-active" d={hubPathFor(node)} pathLength="100" style={{ strokeDashoffset: 100 - nodeProgress * 100, opacity: nodeProgress }} />
                <circle className="clarity-flow-end" cx={node.end[0]} cy={node.end[1]} r="1.05" style={{ opacity: 0.22 + nodeProgress * 0.78 }} />
              </g>
            );
          })}
        </svg>
        {nodes.map((node, index) => {
          const nodeProgress = clamp01((progress - index * 0.055) / (1 - index * 0.055));
          const [x, y] = pointAt(node, nodeProgress);
          return (
            <div className="clarity-node liquid-node" key={node.label} style={{ left: `${x}%`, top: `${y}%`, "--node-index": index } as CSSProperties}>
              <span className="clarity-node-icon"><i /></span>
              <span className="clarity-node-copy"><strong>{node.label}</strong><small>{node.detail}</small></span>
              <span className="clarity-node-check" aria-hidden="true">↗</span>
            </div>
          );
        })}
        <div className="clarity-hub liquid-hub" style={{ opacity: 0.76 + progress * 0.24 }}>
          <span className="clarity-hub-aura" />
          <span className="clarity-hub-symbol"><i /><i /><i /></span>
          <small>DOFACLE FLOW</small>
          <strong>Everything,<br />in sync.</strong>
          <span className="clarity-hub-status"><i /> CONNECTED</span>
        </div>
        <div className="clarity-stage-cursor-hint" aria-hidden="true"><span>↔</span> Move to connect</div>
      </div>
      <figcaption className="clarity-stage-control">
        <span className="clarity-control-label">Separate tasks</span>
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={Math.round(progress * 100)}
          aria-label="Move separate tasks into one connected workflow"
          aria-valuetext={progress > 0.94 ? "One connected workflow" : `${Math.round(progress * 100)} percent connected`}
          onChange={(event) => changeProgress(Number(event.target.value) / 100)}
        />
        <span className="clarity-control-label">One workflow</span>
        <b className="clarity-progress-value">{Math.round(progress * 100)}%</b>
        <button
          className="clarity-play-toggle"
          type="button"
          onClick={() => { resumeFrom.current = progress; setPlaying((value) => !value); }}
          aria-label={playing ? "Pause workflow animation" : "Play workflow animation"}
        >
          {playing ? "Ⅱ Pause" : "▶ Play"}
        </button>
      </figcaption>
    </figure>
  );
}
