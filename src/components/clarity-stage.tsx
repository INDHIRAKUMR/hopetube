"use client";

import { useEffect, useRef, type CSSProperties } from "react";

type FlowNode = {
  label: string; detail: string;
  start: [number, number]; controlA: [number, number];
  controlB: [number, number]; end: [number, number]; hub: [number, number];
};

const nodes: FlowNode[] = [
  { label: "Lead generation", detail: "FIND THE RIGHT PEOPLE", start: [17, 18], controlA: [2, 18], controlB: [5, 28], end: [22, 31], hub: [38, 42] },
  { label: "Follow-ups", detail: "KEEP CONVERSATIONS MOVING", start: [83, 18], controlA: [98, 18], controlB: [95, 28], end: [78, 31], hub: [62, 42] },
  { label: "Enquiries", detail: "CAPTURE EVERY REQUEST", start: [17, 82], controlA: [2, 82], controlB: [5, 72], end: [22, 69], hub: [38, 58] },
  { label: "Customer support", detail: "RESPOND WITH CONTEXT", start: [83, 82], controlA: [98, 82], controlB: [95, 72], end: [78, 69], hub: [62, 58] },
  { label: "CRM updates", detail: "KEEP DATA IN SYNC", start: [50, 7], controlA: [38, 0], controlB: [50, 5], end: [50, 16], hub: [50, 37] },
  { label: "Insights & reports", detail: "TURN ACTIVITY INTO ACTION", start: [50, 93], controlA: [62, 100], controlB: [50, 95], end: [50, 84], hub: [50, 63] }
];

function pointAt(n: FlowNode, t: number): [number, number] {
  const [x0,y0]=n.start,[x1,y1]=n.controlA,[x2,y2]=n.controlB,[x3,y3]=n.end,u=1-t;
  return [u*u*u*x0+3*u*u*t*x1+3*u*t*t*x2+t*t*t*x3,u*u*u*y0+3*u*u*t*y1+3*u*t*t*y2+t*t*t*y3];
}
const pathFor=(n:FlowNode)=>`M ${n.start[0]} ${n.start[1]} C ${n.controlA[0]} ${n.controlA[1]}, ${n.controlB[0]} ${n.controlB[1]}, ${n.end[0]} ${n.end[1]}`;
const hubPathFor=(n:FlowNode)=>`M ${n.end[0]} ${n.end[1]} Q 50 50 ${n.hub[0]} ${n.hub[1]}`;
const clamp=(v:number)=>Math.max(0,Math.min(1,v));
const ease=(t:number)=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;

export function ClarityStage() {
  const stageRef=useRef<HTMLElement|null>(null);
  const nodeRefs=useRef<Array<HTMLDivElement|null>>([]);
  const flowRefs=useRef<Array<SVGPathElement|null>>([]);
  const hubLinkRefs=useRef<Array<SVGPathElement|null>>([]);
  const endpointRefs=useRef<Array<SVGCircleElement|null>>([]);
  const hubRef=useRef<HTMLDivElement|null>(null);
  const frame=useRef<number|null>(null);

  useEffect(()=>{
    const applyProgress=(progress:number)=>{
      stageRef.current?.style.setProperty("--progress",String(progress));
      nodes.forEach((node,index)=>{
        const p=clamp((progress-index*.045)/(1-index*.045));
        const [x,y]=pointAt(node,p);
        const element=nodeRefs.current[index];
        if(element){element.style.left=`${x}%`;element.style.top=`${y}%`;}
        if(flowRefs.current[index])flowRefs.current[index]!.style.strokeDashoffset=String(100-p*100);
        if(hubLinkRefs.current[index]){
          hubLinkRefs.current[index]!.style.strokeDashoffset=String(100-p*100);
          hubLinkRefs.current[index]!.style.opacity=String(p);
        }
        if(endpointRefs.current[index])endpointRefs.current[index]!.style.opacity=String(.22+p*.78);
      });
      if(hubRef.current)hubRef.current.style.opacity=String(.76+progress*.24);
    };

    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){
      applyProgress(1);
      return;
    }
    let start=0;
    const tick=(time:number)=>{
      if(!start)start=time;
      const elapsed=(time-start)%7600;
      const next=elapsed<2600?ease(elapsed/2600):elapsed<4300?1:elapsed<6900?1-ease((elapsed-4300)/2600):0;
      applyProgress(next);
      frame.current=requestAnimationFrame(tick);
    };
    frame.current=requestAnimationFrame(tick);
    return()=>{if(frame.current!==null)cancelAnimationFrame(frame.current);};
  },[]);

  return (
    <figure ref={element=>{stageRef.current=element;}} className="clarity-stage liquid-stage automation-stage" style={{"--progress":0} as CSSProperties}>
      <div className="clarity-stage-topline">
        <span><i /> AUTOMATION, WORKING AS ONE</span>
        <span className="clarity-stage-hint">SIX WORKFLOWS · ONE SHARED SYSTEM</span>
        <span className="clarity-stage-live">LIVE SYSTEM VIEW <b>●</b></span>
      </div>
      <div className="clarity-stage-field">
        <div className="clarity-stage-glow" />
        <svg className="clarity-connections" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="clarity-flow-gradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#a6d9bd"/><stop offset="52%" stopColor="#42a879"/><stop offset="100%" stopColor="#a8d9cf"/></linearGradient></defs>
          {nodes.map((node,index)=><g key={node.label}>
            <path className="clarity-flow-track" d={pathFor(node)}/>
            <path ref={element=>{flowRefs.current[index]=element;}} className="clarity-flow-active" d={pathFor(node)} pathLength="100" style={{strokeDashoffset:100}}/>
            <path className="clarity-hub-link-track" d={hubPathFor(node)}/>
            <path ref={element=>{hubLinkRefs.current[index]=element;}} className="clarity-hub-link clarity-hub-active" d={hubPathFor(node)} pathLength="100" style={{strokeDashoffset:100,opacity:0}}/>
            <circle ref={element=>{endpointRefs.current[index]=element;}} className="clarity-flow-end" cx={node.end[0]} cy={node.end[1]} r="1.05" style={{opacity:.22}}/>
          </g>)}
        </svg>
        {nodes.map((node,index)=><div ref={element=>{nodeRefs.current[index]=element;}} className="clarity-node liquid-node" key={node.label} style={{left:`${node.start[0]}%`,top:`${node.start[1]}%`,"--node-index":index} as CSSProperties}>
          <span className="clarity-node-icon"><i/></span>
          <span className="clarity-node-copy"><strong>{node.label}</strong><small>{node.detail}</small></span>
          <span className="clarity-node-check" aria-hidden="true">↗</span>
        </div>)}
        <div ref={hubRef} className="clarity-hub liquid-hub" style={{opacity:.76}}>
          <span className="clarity-hub-aura"/>
          <span className="clarity-hub-symbol"><i/><i/><i/></span>
          <small>DOFACLE AUTOMATION</small>
          <strong>One system.<br/>Every step.</strong>
          <span className="clarity-hub-status"><i/> CONNECTED</span>
        </div>
      </div>
      <figcaption className="automation-caption">
        <span>Capture the signal.</span><i/><span>Coordinate the work.</span><i/><span>Move business forward.</span>
      </figcaption>
    </figure>
  );
}
