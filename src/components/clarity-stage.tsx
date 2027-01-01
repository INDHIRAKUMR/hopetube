"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

type FlowNode = { label: string; detail: string; start: [number,number]; controlA: [number,number]; controlB: [number,number]; end: [number,number] };
const nodes: FlowNode[] = [
 {label:"New enquiry",detail:"CUSTOMER",start:[18,43],controlA:[2,12],controlB:[8,10],end:[12,15]},
 {label:"Customer data",detail:"INFORMATION",start:[82,43],controlA:[98,12],controlB:[92,10],end:[88,15]},
 {label:"Team updates",detail:"OPERATIONS",start:[18,57],controlA:[2,88],controlB:[8,90],end:[12,85]},
 {label:"Approvals",detail:"DECISIONS",start:[82,57],controlA:[98,88],controlB:[92,90],end:[88,85]},
 {label:"Payments",detail:"TRANSACTIONS",start:[42,18],controlA:[25,0],controlB:[40,0],end:[50,7]},
 {label:"Reporting",detail:"INSIGHT",start:[58,82],controlA:[75,100],controlB:[60,100],end:[50,93]}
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
   const cycle=((time-start)%7600)/7600;
   const t=cycle<.48?cycle/.48:cycle<.62?1:1-(cycle-.62)/.38;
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
    {nodes.map((n,index)=>{const edge=[[37,43],[63,43],[37,57],[63,57],[50,37],[50,63]][index];return <g key={n.label}><path className="clarity-flow-track" d={pathFor(n)}/><path className="clarity-flow-active" d={pathFor(n)} pathLength="100" style={{strokeDashoffset:100-progress*100}}/><path className="clarity-hub-link" d={"M "+n.end[0]+" "+n.end[1]+" Q 50 50 "+edge[0]+" "+edge[1]} style={{opacity:progress}}/><circle className="clarity-flow-end" cx={n.end[0]} cy={n.end[1]} r="1.05" style={{opacity:.25+progress*.75}}/></g>;})}
   </svg>
   {nodes.map((n,index)=>{const [x,y]=pointAt(n,progress);return <div className="clarity-node liquid-node" key={n.label} style={{left:x+"%",top:y+"%","--node-index":index} as CSSProperties}><span className="clarity-node-icon"><i/></span><span className="clarity-node-copy"><strong>{n.label}</strong><small>{n.detail}</small></span><span className="clarity-node-check">↗</span></div>;})}
   <div className="clarity-hub liquid-hub" style={{opacity:.72+progress*.28}}><span className="clarity-hub-aura"/><span className="clarity-hub-symbol"><i/><i/><i/></span><small>DOFACLE FLOW</small><strong>Everything,<br/>in sync.</strong><span className="clarity-hub-status"><i/> CONNECTED</span></div>
  </div>
  <figcaption className="clarity-stage-control"><span>Separate tasks</span><input type="range" min={0} max={100} value={Math.round(progress*100)} aria-label="Move separate tasks into one connected workflow" onChange={event=>{manual.current=true;if(frame.current!==null)cancelAnimationFrame(frame.current);setProgress(Number(event.target.value)/100);}}/><span>One workflow</span><b className="clarity-progress-value">{Math.round(progress*100)}%</b></figcaption>
 </figure>;
}
