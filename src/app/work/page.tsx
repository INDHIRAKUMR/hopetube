import { createPageMetadata } from "@/lib/seo";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";

export const metadata = createPageMetadata("Work & demonstrations", "Explore illustrative capability demonstrations from DOFACLE. Verified client work will be published separately when approved.", "/work");

const demos = [
  { n:"01", type:"Illustrative workflow", title:"From incoming request to a clearer next step", copy:"A concept showing how an enquiry could be captured, categorised, and routed with a human review point before action.", labels:["Workflow mapping","Human approval","Operational visibility"] },
  { n:"02", type:"Concept experience", title:"A more useful digital first impression", copy:"An illustrative direction for connecting a clear proposition, useful information, and a friction-aware customer journey.", labels:["Information architecture","Responsive experience","Conversion clarity"] },
  { n:"03", type:"System concept", title:"A shared view of operational information", copy:"A sample dashboard concept showing how fragmented updates could become a more coherent operational picture.", labels:["Data integration","Decision support","Interface design"] },
];

export default function WorkPage() {
  return <main id="main-content"><PageIntro eyebrow="Work / Demonstrations" title={<>Show the thinking.<br/><em>Make it tangible.</em></>} summary="These are illustrative concepts created to explain our approach. They are not represented as deployed client projects or measured business outcomes."/>
    <section className="section-wrap work-list">{demos.map((demo)=><article className="work-item" key={demo.n}><div className="work-art" aria-hidden="true"><div className="work-art-top"><span>DOFACLE / CONCEPT</span><span>{demo.n}</span></div><div className="work-art-lines"><i/><i/><i/><i/></div><div className="work-art-core">{demo.n}<small>ILLUSTRATIVE<br/>EXPERIENCE</small></div><div className="work-art-bottom"><span>STRATEGY</span><span>DESIGN</span><span>ENGINEERING</span></div></div><div className="work-item-copy"><p className="eyebrow">{demo.type} / {demo.n}</p><h2>{demo.title}</h2><p>{demo.copy}</p><div className="work-tags">{demo.labels.map((label)=><span key={label}>{label}</span>)}</div></div></article>)}</section>
    <section className="simple-cta"><div className="section-wrap simple-cta-inner"><p className="eyebrow">Have a real problem in mind?</p><h2>Let’s make the<br/><em>next example yours.</em></h2><Link className="button button-dark" href="/contact">Discuss a project <span aria-hidden="true">↗</span></Link></div></section>
  </main>;
}
