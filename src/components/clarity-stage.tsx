"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

type FlowNode = { label: string; detail: string; start: [number,number]; controlA: [number,number]; controlB: [number,number]; end: [number,number] };
const nodes: FlowNode[] = [
 {label:"New enquiry",detail:"CUSTOMER",start:[2,8],controlA:[5,2],controlB:[18,8],end:[13,15]},
 {label:"Customer data",detail:"INFORMATION",start:[75,7],controlA:[91,3],controlB:[83,17],end:[64,15]},
 {label:"Team updates",detail:"OPERATIONS",start:[1,73],controlA:[4,89],controlB:[18,84],end:[13,69]},
 {label:"Approvals",detail:"DECISIONS",start:[76,73],controlA:[94,88],controlB:[82,80],end:[64,69]},
 {label:"Payments",detail:"TRANSACTIONS",start:[38,-2],controlA:[22,-1],controlB:[24,8],end:[38,2]},
 {label:"Reporting",detail:"INSIGHT",start:[38,88],controlA:[22,96],controlB:[26,83],end:[38,84]}
];
function pointAt(n:FlowNode,t:number):[number,number]{
 const [x0,y0]=n.start,[x1,y1]=n.controlA,[x2,y2]=n.controlB,[x3,y3]=n.end,u=1-t;
 return [u*u*u*x0+3*u*u*t*x1+3*u*t*t*x2+t*t*t*x3,u*u*u*y0+3*u*u*t*y1+3*u*t*t*y2+t*t*t*y3];
}
function pathFor(n:FlowNode){const [x0,y0]=n.start,[x1,y1]=n.controlA,[x2,y2]=n.controlB,[x3,y3]=n.end;return "M "+x0+" "+y0+" C "+x1+" "+y1+", "+x2+" "+y2+", "+x3+" "+y3;}

export function ClarityStage(){
 const [progress,setProgress]=useState(0);
 const frame=useRef<number|null>(null);
 const manual=useRef(false);
 useEffect(()=>{
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches){setProgress(1);return;}
  let start=0;
  const tick=(time:number)=>{
   if(manual.current)return;
   if(!start)start=time;
   const cycle=((time-start)%5600)/5600;
   const t=cycle<.72?cycle/.72:1;
   const eased=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
   setProgress(eased);
   frame.current=requestAnimationFrame(tick);
  };
  frame.current=requestAnimationFrame(tick);
  return ()=>{if(frame.current!==null)cancelAnimationFrame(frame.current);};
 },[]);
 return <figure className="clarity-stage liquid-stage" style={{"--progress":progress} as CSSProperties}>
  <div className="clarity-stage-topline"><span><i/> A CONNECTED WORKFLOW</span><span>LIVE SYSTEM VIEW <b>●</b></span></div>
  <div className="clarity-stage-field" aria-hidden="true">
   <div className="clarity-stage-glow"/>
   <svg className="clarity-connections" viewBox="0 0 100 100" preserveAspectRatio="none">
    <defs><linearGradient id="clarity-flow-gradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#a6d9bd"/><stop offset="52%" stopColor="#69b89b"/><stop offset="100%" stopColor="#a8d9cf"/></linearGradient></defs>
    {nodes.map(n=><g key={n.label}><path className="clarity-flow-track" d={pathFor(n)}/><path className="clarity-flow-active" d={pathFor(n)} pathLength="100" style={{strokeDashoffset:100-progress*100}}/><circle className="clarity-flow-end" cx={n.end[0]} cy={n.end[1]} r="1.05" style={{opacity:.25+progress*.75}}/></g>)}
   </svg>
   {nodes.map((n,index)=>{const [x,y]=pointAt(n,progress);return <div className="clarity-node liquid-node" key={n.label} style={{left:x+"%",top:y+"%","--node-index":index} as CSSProperties}><span className="clarity-node-icon"><i/></span><span className="clarity-node-copy"><strong>{n.label}</strong><small>{n.detail}</small></span><span className="clarity-node-check">↗</span></div>;})}
   <div className="clarity-hub liquid-hub" style={{opacity:.72+progress*.28}}><span className="clarity-hub-aura"/><span className="clarity-hub-symbol"><i/><i/><i/></span><small>DOFACLE FLOW</small><strong>Everything,<br/>in sync.</strong><span className="clarity-hub-status"><i/> CONNECTED</span></div>
  </div>
  <figcaption className="clarity-stage-control"><span>Separate tasks</span><input type="range" min={0} max={100} value={Math.round(progress*100)} aria-label="Move separate tasks into one connected workflow" onChange={event=>{manual.current=true;if(frame.current!==null)cancelAnimationFrame(frame.current);setProgress(Number(event.target.value)/100);}}/><span>One workflow</span><b className="clarity-progress-value">{Math.round(progress*100)}%</b></figcaption>
 </figure>;
}
