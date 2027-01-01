import { createPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";

export const metadata = createPageMetadata("Work & demonstrations", "Explore practical concept demonstrations from DOFACLE across connected workflows, digital experiences and operational systems.", "/work");

const demos = [
 {n:"01",type:"CONNECTED WORKFLOW",title:"From scattered requests to one clear flow.",copy:"See how enquiries, decisions and follow-ups can move through one simple, visible process.",labels:["Workflow design","Human review","Clear ownership"]},
 {n:"02",type:"DIGITAL EXPERIENCE",title:"Make every interaction feel effortless.",copy:"A concept for bringing useful content, clear actions and a consistent customer journey together.",labels:["Experience design","Responsive UI","Customer journey"]},
 {n:"03",type:"OPERATIONAL SYSTEM",title:"Turn updates into useful insight.",copy:"A shared view that helps teams understand what is happening and what needs attention next.",labels:["Connected data","Live visibility","Decision support"]}
];

export default function WorkPage(){
 return <main id="main-content">
  <PageIntro eyebrow="Work / Demonstrations" title={<>Ideas you can<br/><em>see in action.</em></>} summary="Explore three practical concepts. Each one shows how thoughtful design and connected technology can make everyday work simpler."/>
  <section className="section-wrap work-list work-gallery">
   {demos.map(demo=><article className="work-item premium-work-item" key={demo.n}>
    <div className="work-art" aria-label={"Concept illustration "+demo.n}>
     <div className="work-art-top"><span>DOFACLE / DEMO</span><span>{demo.n} — 03</span></div>
     <div className="work-art-orbit work-art-orbit-one"/><div className="work-art-orbit work-art-orbit-two"/>
     <div className="work-art-flow"><span className="work-art-bubble bubble-one">{demo.n}</span><span className="work-art-bubble bubble-two">↗</span><span className="work-art-bubble bubble-three">+</span><span className="work-art-bubble bubble-four">●</span><span className="work-art-core"><i/><i/><i/></span></div>
     <div className="work-art-bottom"><span>THINK</span><span>CONNECT</span><span>MAKE</span></div>
    </div>
    <div className="work-item-copy"><p className="eyebrow"><span className="work-number-pill">{demo.n}</span>{demo.type}</p><h2>{demo.title}</h2><p>{demo.copy}</p><div className="work-tags">{demo.labels.map(label=><span key={label}>{label}</span>)}</div></div>
   </article>)}
  </section>
  <section className="simple-cta"><div className="section-wrap simple-cta-inner"><p className="eyebrow">Have a challenge in mind?</p><h2>Let’s build a better<br/><em>way forward.</em></h2><Link className="button button-dark" href="/contact">Discuss a project <span aria-hidden="true">↗</span></Link></div></section>
 </main>;
}
