"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";

// Scattered source tasks move into a clear, connected workflow.
const tiles: [string, number, number, number, number, number][] = [
  ["New enquiry", 4, 6, -9, 3, 8], ["Spreadsheet", 58, 66, 8, 35.5, 8], ["Follow-up", 39, 2, 6, 68, 8],
  ["Approval", 67, 27, -12, 3, 41], ["Invoice", 10, 72, 11, 35.5, 41], ["Weekly report", 31, 40, -6, 68, 41],
  ["Website", 66, 4, 13, 3, 74], ["Customer record", 2, 38, 7, 35.5, 74], ["Dashboard", 36, 75, -8, 68, 74],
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
      start ||= time + 700;
      const t = Math.min(Math.max((time - start) / 1800, 0), 1);
      setProgress(1 - Math.pow(1 - t, 3));
      if (t < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => { if (frame.current !== null) cancelAnimationFrame(frame.current); };
  }, []);

  return (
    <figure className="clarity-stage glass" style={{ "--progress": progress } as CSSProperties}>
      <div className="clarity-stage-field" aria-hidden="true">
        {tiles.map(([label, sx, sy, rotation, ox, oy]) => (
          <span className="clarity-tile glass" key={label}
            style={{ "--sx": sx, "--sy": sy, "--rotation": rotation, "--ox": ox, "--oy": oy } as CSSProperties}>
            {label}
          </span>
        ))}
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
      </figcaption>
    </figure>
  );
}
