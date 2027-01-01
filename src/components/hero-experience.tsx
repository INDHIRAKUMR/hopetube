"use client";
import { useEffect, useRef } from "react";
export function HeroExperience(){
 const stage=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const node=stage.current;if(!node)return;
  const reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduce){node.classList.add("is-ready");return}
  const reveal=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){node.classList.add("is-ready");reveal.disconnect()}}),{threshold:.12});
  reveal.observe(node);
  const move=(event:PointerEvent)=>{const rect=node.getBoundingClientRect();const x=(event.clientX-rect.left)/rect.width-.5;const y=(event.clientY-rect.top)/rect.height-.5;node.style.setProperty("--pointer-x",(x*10)+"deg");node.style.setProperty("--pointer-y",(y*-8)+"deg")};
  const leave=()=>{node.style.setProperty("--pointer-x","0deg");node.style.setProperty("--pointer-y","0deg")};
  node.addEventListener("pointermove",move);node.addEventListener("pointerleave",leave);
  return()=>{reveal.disconnect();node.removeEventListener("pointermove",move);node.removeEventListener("pointerleave",leave)};
 },[]);
 return <div className="hero-v2-art hero-experience" ref={stage} aria-label="Interactive three-dimensional composition representing connected ideas and systems" role="img">
  <div className="hero-scene">
   <div className="scene-grid"/>
   <div className="scene-orbit orbit-one"/><div className="scene-orbit orbit-two"/><div className="scene-orbit orbit-three"/>
   <div className="scene-shadow"/>
   <div className="scene-glass slab slab-back"/><div className="scene-glass slab slab-middle"/><div className="scene-glass slab slab-front"/>
   <div className="scene-core"><span className="core-highlight"/><span className="core-letter">D</span><span className="core-label">IDEAS IN MOTION</span></div>
   <div className="scene-node node-one"><span/> STRATEGY <b>01</b></div>
   <div className="scene-node node-two"><span/> EXPERIENCE <b>02</b></div>
   <div className="scene-node node-three"><span/> ENGINEERING <b>03</b></div>
   <div className="scene-coordinate">13° 04′ N<br/>80° 16′ E</div>
   <div className="scene-crosshair crosshair-one">+</div><div className="scene-crosshair crosshair-two">+</div>
  </div>
  <div className="art-index">01 <span>/</span> 05</div>
 </div>;
}