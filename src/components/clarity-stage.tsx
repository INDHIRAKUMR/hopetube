"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";

// Independent tasks converge into one connected operating system.
const tiles: [string, number, number, number, number, number][] = [
  ["New enquiry", 4, 6, -12, 3, 8],
  ["Spreadsheet", 58, 66, 9, 35.5, 8],
  ["Follow-up", 39, 2, 7, 68, 8],
  ["Approval", 67, 27, -14, 3, 41],
  ["Invoice", 10, 72, 12, 68, 41],
  ["Weekly report", 31, 40, -8, 3, 74],
  ["Website", 66, 4, 13, 35.5, 74],
  ["Customer record", 2, 38, 8, 68, 74],
];

const connections = [
  "M50 50 L17.5 17", "M50 50 L50 17", "M50 50 L82.5 17",
  "M50 50 L17.5 50", "M50 50 L82.5 50",
  "M50 50 L17.5 83", "M50 50 L50 83", "M50 50 L82.5 83",
];

export function ClarityStage() {
  const [progress, setProgress] = useState(0);
  const frame = useRef<number | null>(null);
  const userControlled = useRef(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setProgress(1); return; }
    let start = 0;
    const tick = (time: number) => {
      if (userControlled.current) return;
      start ||= time + 500;
      const t = Math.min(Math.max((time - start) / 2600, 0), 1);
      setProgress(1 - Math.pow(1 - t, 3));
      if (t < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => { if (frame.current !== null) cancelAnimationFrame(frame.current); };
  }, []);

  return (
    <figure className="clarity-stage glass" style={{ "--progress": progress } as CSSProperties}>
      <div className="clarity-stage-field" aria-hidden="true">
        <svg className="clarity-connections" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id="clarity-line-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#86b9bd" />
              <stop offset="100%" stopColor="#718fc0" />
            </linearGradient>
          </defs>
          {connections.map((path, index) => (
            <path key={path} d={path} pathLength="100" style={{
              strokeDashoffset: 100 - progress * 100,
              opacity: Math.max(0, (progress - 0.12) / 0.88),
              transition: "stroke-dashoffset .08s linear, opacity .12s linear",
              animationDelay: `${index * 45}ms`,
            }} />
          ))}
          {connections.map((_, index) => {
            const points = [[17.5,17],[50,17],[82.5,17],[17.5,50],[82.5,50],[17.5,83],[50,83],[82.5,83]];
            return <circle key={index} cx={points[index][0]} cy={points[index][1]} r="1.05"
              className="clarity-connection-dot" style={{ opacity: progress }} />;
          })}
        </svg>
        {tiles.map(([label, sx, sy, rotation, ox, oy]) => (
          <span className="clarity-tile glass" key={label}
            style={{ "--sx": sx, "--sy": sy, "--rotation": rotation, "--ox": ox, "--oy": oy } as CSSProperties}>
            <i aria-hidden="true" />{label}
          </span>
        ))}
        <div className="clarity-hub" style={{ opacity: 0.18 + progress * 0.82 }}>
          <span className="clarity-hub-pulse" />
          <small>DOFACLE FLOW</small>
          <strong>One connected<br />system</strong>
          <span className="clarity-hub-status"><i /> SYNCED</span>
        </div>
      </div>
      <figcaption className="clarity-stage-control">
        <span>Scattered</span>
        <input type="range" min={0} max={100} value={Math.round(progress * 100)}
          aria-label="Move tasks from scattered to connected"
          onChange={(event) => {
            userControlled.current = true;
            if (frame.current !== null) cancelAnimationFrame(frame.current);
            setProgress(Number(event.target.value) / 100);
          }} />
        <span>Connected</span>
        <b className="clarity-progress-value">{Math.round(progress * 100)}%</b>
      </figcaption>
    </figure>
  );
}
