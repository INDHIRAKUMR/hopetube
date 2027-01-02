"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";

type PageKey = "home" | "about" | "vision" | "technology" | "ai" | "products" | "solutions" | "services" | "innovation" | "projects" | "contact" | "demo";

const nav = [
  { label: "Home", href: "/", key: "home" },
  { label: "About", href: "/about", key: "about" },
  { label: "Technology", href: "/technology", key: "technology" },
  { label: "Products", href: "/products", key: "products" },
  { label: "Solutions", href: "/solutions", key: "solutions" },
  { label: "Services", href: "/services", key: "services" },
  { label: "Projects", href: "/projects", key: "projects" },
  { label: "Contact", href: "/contact", key: "contact" },
  { label: "Our Vision", href: "/vision", key: "vision" },
  { label: "Artificial Intelligence", href: "/artificial-intelligence", key: "ai" },
  { label: "Innovation & Research", href: "/innovation", key: "innovation" },
  { label: "Book a Demo", href: "/book-a-demo", key: "demo" },
];

const pageData: Record<Exclude<PageKey, "home" | "contact" | "demo">, { eyebrow: string; title: string; description: string; lead: string; cards: { tag: string; title: string; body: string; points?: string[] }[] }> = {
  about: {
    eyebrow: "About DOFACLE / A point of view",
    title: "Technology with a point of view.",
    description: "We bring artificial intelligence, search visibility and digital experiences together to help ambitious businesses move forward.",
    lead: "DOFACLE exists to turn intelligence into everyday advantage. We design technology that feels effortless, works around the clock and scales with ambition, built for a world that moves at the speed of ideas.",
    cards: [
      { tag: "01 / PRINCIPLE", title: "Technology-first", body: "Start with the opportunity technology creates, then shape it around a real human and business need." },
      { tag: "02 / PRINCIPLE", title: "Trustworthy", body: "Be clear about what a system does, how it behaves and where people remain in control." },
      { tag: "03 / PRINCIPLE", title: "Craft", body: "Sweat the details: performance, usability, clarity, accessibility and long-term maintainability." },
      { tag: "04 / PRINCIPLE", title: "Global mindset", body: "Build with the ambition, quality and adaptability expected of products serving a connected world." },
      { tag: "OUR MISSION", title: "Make intelligence useful", body: "Help businesses apply AI, search and digital experiences to real challenges with clarity and care." },
      { tag: "OUR VISION", title: "A more effortless digital world", body: "Make useful technology feel natural, accessible and dependable in everyday work." },
      { tag: "LOOKING AHEAD", title: "Ambition without boundaries", body: "Keep learning, experimenting and creating technology experiences that can serve a connected world." },
    ],
  },
  vision: {
    eyebrow: "Our Vision / Today · Next · Beyond",
    title: "Make intelligent technology feel effortless.",
    description: "Our ambition is to make useful intelligence more accessible, connected and practical in everyday business.",
    lead: "We see a future where digital experiences anticipate needs, intelligent agents take care of repetitive work, and people have more room to focus on decisions, creativity and progress.",
    cards: [
      { tag: "HORIZON 01 / TODAY", title: "Make it useful", body: "Create dependable AI agents, discoverable websites and digital experiences that solve clear problems." },
      { tag: "HORIZON 02 / NEXT", title: "Connect the work", body: "Bring tools, information and customer journeys together into more coherent experiences." },
      { tag: "HORIZON 03 / BEYOND", title: "Expand possibility", body: "Explore new ways for people and intelligent systems to collaborate responsibly at scale." },
    ],
  },
  technology: {
    eyebrow: "Technology / Thoughtfully engineered",
    title: "A connected foundation for what comes next.",
    description: "We think about technology as a complete experience: from information and intelligence to the moments people actually use.",
    lead: "Good technology is more than a collection of tools. It is a dependable system that turns the right information into useful action, with clarity at every step.",
    cards: [
      { tag: "01 / INPUT", title: "Data", body: "Relevant information provides context. Good experiences begin with useful, well-structured inputs." },
      { tag: "02 / INTELLIGENCE", title: "Models", body: "AI models help interpret context, generate responses and support carefully defined tasks." },
      { tag: "03 / ACTION", title: "Agents", body: "AI agents coordinate steps, tools and workflows while keeping boundaries and human oversight clear." },
      { tag: "04 / OUTCOME", title: "Experiences", body: "The value becomes real in the websites, conversations and workflows people interact with." },
    ],
  },
  ai: {
    eyebrow: "Artificial Intelligence / Useful by design",
    title: "Intelligence that works with people.",
    description: "We focus on practical AI experiences that help businesses respond, organise and move work forward.",
    lead: "AI should make work clearer, not more complicated. Our approach centres on useful outcomes, transparent behaviour, responsible implementation and meaningful human oversight.",
    cards: [
      { tag: "FOCUS 01", title: "Conversational experiences", body: "Create helpful ways for people to ask questions, find information and get support.", points: ["Natural-language interactions", "Context-aware responses", "Clear hand-off to people"] },
      { tag: "FOCUS 02", title: "Workflow assistance", body: "Support repeatable tasks and connected processes with defined boundaries.", points: ["Task orchestration", "Human approval points", "Operational visibility"] },
      { tag: "FOCUS 03", title: "Knowledge access", body: "Make business information easier to find, understand and use.", points: ["Structured knowledge", "Relevant retrieval", "Useful summaries"] },
      { tag: "RESPONSIBLE AI", title: "People stay in control", body: "Privacy, security, accuracy, transparency and human review are essential considerations in every AI experience." },
    ],
  },
  products: {
    eyebrow: "Products / A growing portfolio",
    title: "Purpose-built products. Clear outcomes.",
    description: "A place for DOFACLE products and digital tools designed to make intelligent work more accessible.",
    lead: "Our product portfolio is evolving. The concepts below are editable placeholders until product names, features and availability are confirmed.",
    cards: [
      { tag: "PRODUCT 01 / EDITABLE PLACEHOLDER", title: "Product name to be announced", body: "Add the confirmed product value proposition and audience here.", points: ["Capability one — placeholder", "Capability two — placeholder", "Capability three — placeholder"] },
      { tag: "PRODUCT 02 / EDITABLE PLACEHOLDER", title: "Product name to be announced", body: "Add a concise description of the problem this product solves.", points: ["Capability one — placeholder", "Capability two — placeholder", "Capability three — placeholder"] },
      { tag: "PRODUCT 03 / EDITABLE PLACEHOLDER", title: "Product name to be announced", body: "Add product positioning, intended users and expected value.", points: ["Capability one — placeholder", "Capability two — placeholder", "Capability three — placeholder"] },
    ],
  },
  solutions: {
    eyebrow: "Solutions / Designed around outcomes",
    title: "Solve the right problem. Create a better experience.",
    description: "A considered combination of AI agents, search visibility and AI-powered websites for modern businesses.",
    lead: "Start with the challenge and shape the right digital response around the people, processes and outcomes that matter.",
    cards: [
      { tag: "SOLUTION 01", title: "Customer engagement", body: "Help customers get timely answers and a more consistent experience through AI-powered conversations." },
      { tag: "SOLUTION 02", title: "Search visibility", body: "Make your business easier to discover with thoughtful SEO and search-focused content structure." },
      { tag: "SOLUTION 03", title: "Digital presence", body: "Create a modern, high-performing website that communicates value and supports conversion." },
      { tag: "SOLUTION 04 / PLACEHOLDER", title: "A solution shaped around you", body: "Describe a custom solution here once its scope and capabilities are confirmed." },
    ],
  },
  services: {
    eyebrow: "Services / Four connected capabilities",
    title: "The capabilities to move your business forward.",
    description: "AI agents, SEO, AI-powered websites and business process automation — four connected capabilities designed around practical digital outcomes.",
    lead: "We combine AI, search strategy, modern web experiences and connected workflows to help businesses reduce repetitive work and serve people better.",
    cards: [
      { tag: "01 / AI AGENTS", title: "Always-on assistance.", body: "AI agents can support conversations, answer common questions and assist defined workflows, with clear boundaries and human hand-off.", points: ["Customer enquiry assistance", "Knowledge-based responses", "Workflow support and escalation"] },
      { tag: "02 / SEO", title: "Be found when it matters.", body: "Search engine optimisation helps the right audience discover your business through useful content and a technically sound website.", points: ["Technical SEO foundations", "On-page structure and content", "Search visibility improvements"] },
      { tag: "03 / AI-POWERED WEBSITES", title: "A smarter digital presence.", body: "Modern websites that combine thoughtful design, clear messaging and AI-powered experiences where they add genuine value.", points: ["Responsive website experiences", "Conversion-focused structure", "AI-enabled features where appropriate"] },\n      { tag: "04 / BUSINESS PROCESS AUTOMATION", title: "Less repetitive work. More momentum.", body: "Connect the tools and steps behind everyday operations to reduce manual hand-offs and make repeatable processes more consistent.", points: ["Workflow mapping and automation", "App and data integrations", "Approvals, notifications and reporting"] },
    ],
  },
  innovation: {
    eyebrow: "Innovation & Research / Explore what is next",
    title: "Curiosity, translated into useful progress.",
    description: "We explore emerging ideas with a practical question: how can this make an experience or workflow meaningfully better?",
    lead: "Innovation is not novelty for its own sake. It is a disciplined process of learning, testing and turning promising ideas into useful experiences.",
    cards: [
      { tag: "RESEARCH THEME 01 / PLACEHOLDER", title: "Agentic experiences", body: "Add confirmed research focus, experiments and learnings here." },
      { tag: "RESEARCH THEME 02 / PLACEHOLDER", title: "Search and discovery", body: "Add confirmed research focus, experiments and learnings here." },
      { tag: "RESEARCH THEME 03 / PLACEHOLDER", title: "Human-centred AI", body: "Add confirmed research focus, experiments and learnings here." },
      { tag: "PUBLICATIONS / PLACEHOLDER", title: "Ideas worth sharing", body: "Publication titles, authors and dates will be added when confirmed." },
    ],
  },
  projects: {
    eyebrow: "Projects / Selected work",
    title: "Ideas made tangible.",
    description: "A showcase for thoughtful digital work, intelligent experiences and measurable progress.",
    lead: "Project stories will be published here as work is approved for public sharing. The cards below are placeholders, not client claims or completed case studies.",
    cards: Array.from({ length: 6 }, (_, i) => ({ tag: `PROJECT 0${i + 1} / EDITABLE PLACEHOLDER`, title: "Project title to be added", body: "Add an approved project summary, the challenge, the approach and verified outcomes here." })),
  },
};

function Arrow() { return <span aria-hidden="true" className="brand-arrow">↗</span>; }

export function BrandHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => { setOpen(false); }, [pathname]);

  const active = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);
  const primary = nav.slice(1, 8);
  const more = nav.slice(8, 11);

  return <>
    <div className="brand-scroll-progress" style={{ width: progress + "%" }} />
    <header className="brand-header">
      <div className="brand-header-inner">
        <Link href="/" className="brand-logo" aria-label="DOFACLE home">
          <Image src="/DOFACLE_LOGO.png" alt="DOFACLE" width={190} height={52} priority />
        </Link>
        <nav className="brand-desktop-nav" aria-label="Main navigation">
          {primary.map(item => <Link key={item.key} href={item.href} aria-current={active(item.href) ? "page" : undefined}>{item.label}</Link>)}
          <div className="brand-more">
            <button type="button" className="brand-more-trigger" aria-haspopup="true">More <span>⌄</span></button>
            <div className="brand-more-menu">{more.map(item => <Link key={item.key} href={item.href} aria-current={active(item.href) ? "page" : undefined}>{item.label}<Arrow /></Link>)}</div>
          </div>
        </nav>
        <Link className="brand-demo-button desktop-demo" href="/book-a-demo">Book a Demo <Arrow /></Link>
        <div className="brand-mobile-actions">
          <Link className="brand-demo-button" href="/book-a-demo">Book a Demo</Link>
          <button className={open ? "brand-menu-toggle is-open" : "brand-menu-toggle"} type="button" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} onClick={() => setOpen(v => !v)}><span /><span /><span /></button>
        </div>
      </div>
    </header>
    {open && <div className="brand-mobile-backdrop" onClick={() => setOpen(false)}>
      <div className="brand-mobile-panel" onClick={event => event.stopPropagation()}>
        <p className="brand-mobile-kicker">EXPLORE DOFACLE</p>
        {nav.map((item, index) => <Link key={item.key} href={item.href} style={{ animationDelay: (index * 35) + "ms" }} className={active(item.href) ? "is-current" : ""} aria-current={active(item.href) ? "page" : undefined}><span>{String(index + 1).padStart(2, "0")}</span>{item.label}<Arrow /></Link>)}
      </div>
    </div>}
  </>;
}

export function BrandFooter() {
  const columns = [
    { title: "Company", links: [["About", "/about"], ["Our Vision", "/vision"], ["Technology", "/technology"], ["Projects", "/projects"]] },
    { title: "Offerings", links: [["Artificial Intelligence", "/artificial-intelligence"], ["Products", "/products"], ["Solutions", "/solutions"], ["Services", "/services"]] },
    { title: "Connect", links: [["Contact", "/contact"], ["Book a Demo", "/book-a-demo"], ["Email DOFACLE", "mailto:dofacle@gmail.com"]] },
  ];
  return <footer className="brand-footer-shell">
    <div className="brand-footer glass-panel">
      <div className="brand-footer-top">
        <div className="brand-footer-identity"><Link href="/"><Image src="/DOFACLE_LOGO.png" alt="DOFACLE" width={180} height={50} /></Link><p>Intelligence, engineered for what comes next.</p><a href="mailto:dofacle@gmail.com">dofacle@gmail.com <Arrow /></a></div>
        {columns.map(column => <div className="brand-footer-column" key={column.title}><h3>{column.title}</h3>{column.links.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}</div>)}
      </div>
      <div className="brand-footer-bottom"><span>© {new Date().getFullYear()} DOFACLE. All rights reserved.</span><div><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms">Terms & Conditions</Link></div><span>Built for a world that moves at the speed of ideas.</span></div>
    </div>
  </footer>;
}

function LeadForm({ kind }: { kind: "contact" | "demo" }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const fields = kind === "contact"
    ? [{ name: "name", label: "Your name", type: "text" }, { name: "email", label: "Email address", type: "email" }, { name: "subject", label: "Subject", type: "text" }, { name: "message", label: "Tell us about it", type: "textarea" }]
    : [{ name: "name", label: "Your name", type: "text" }, { name: "email", label: "Work email", type: "email" }, { name: "company", label: "Company", type: "text" }, { name: "interest", label: "Area of interest", type: "select" }, { name: "message", label: "What would you like to explore?", type: "textarea" }];

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const next: Record<string, string> = {};
    for (const field of fields) {
      const value = String(data.get(field.name) ?? "").trim();
      if (!value) next[field.name] = "This field is required.";
      else if (field.name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) next[field.name] = "Enter a valid email address.";
      else if (field.name === "message" && value.length < 15) next[field.name] = "Please enter at least 15 characters.";
    }
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      const target = form.elements.namedItem(first) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null;
      target?.focus();
      return;
    }
    const subject = kind === "demo" ? "DOFACLE demo request" : String(data.get("subject"));
    const body = fields.map(field => field.label + ": " + String(data.get(field.name) ?? "")).join("\n\n");
    const mailto = "mailto:dofacle@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    window.location.href = mailto;
    setSent(true);
    form.reset();
  }

  return <form className="brand-form glass-panel" onSubmit={submit} noValidate>
    <div className="brand-form-heading"><span>{kind === "demo" ? "LET’S FIND THE RIGHT NEXT STEP" : "START A CONVERSATION"}</span><h2>{kind === "demo" ? "See what’s possible." : "Tell us what matters."}</h2><p>Share a little context. We’ll take it from there.</p></div>
    <div className="brand-form-grid">
      {fields.map(field => <label className={field.type === "textarea" ? "brand-field field-wide" : "brand-field"} key={field.name}>
        <span>{field.label}</span>
        {field.type === "textarea" ? <textarea name={field.name} rows={4} placeholder="A few details will help us understand..." aria-invalid={!!errors[field.name]} /> :
          field.type === "select" ? <select name={field.name} defaultValue="" aria-invalid={!!errors[field.name]}><option value="" disabled>Select an area</option><option>AI Agents</option><option>SEO</option><option>AI-Powered Websites</option><option>Business Process Automation</option><option>Other / Not sure yet</option></select> :
          <input name={field.name} type={field.type} placeholder={field.name === "email" ? "you@company.com" : field.name === "company" ? "Company name" : "Enter here"} aria-invalid={!!errors[field.name]} />}
        {errors[field.name] && <small className="brand-field-error">{errors[field.name]}</small>}
      </label>)}
    </div>
    <div className="brand-form-submit"><button className="brand-demo-button" type="submit">{kind === "demo" ? "Request a Demo" : "Send Enquiry"} <Arrow /></button><p>Submitting opens your email app with your message addressed to <a href="mailto:dofacle@gmail.com">dofacle@gmail.com</a>.</p></div>
    {sent && <p className="brand-form-success" role="status">Your email draft has been prepared. If it did not open, <a href="mailto:dofacle@gmail.com">email DOFACLE directly</a>.</p>}
  </form>;
}

function HeroCards() {
  const items = [{ n: "01", title: "AI Agents", status: "Always on", icon: "✳" }, { n: "02", title: "SEO", status: "Found first", icon: "⌕" }, { n: "03", title: "AI Websites", status: "Converting", icon: "↗" }];
  return <div className="brand-hero-cards">{items.map((item, i) => <article className={"brand-hero-card hero-card-" + (i + 1)} key={item.title}><div className="brand-card-top"><span>{item.n} / CAPABILITY</span><i /></div><div className="brand-card-icon">{item.icon}</div><h3>{item.title}</h3><p>{item.status}</p></article>)}</div>;
}

function HomePage() {
  const statementWords = "DOFACLE exists to turn intelligence into everyday advantage. We design technology that feels effortless, works around the clock and scales with ambition, built for a world that moves at the speed of ideas.".split(" ");
  return <>
    <section className="brand-hero">
      <div className="brand-hero-orbit orbit-a" /><div className="brand-hero-orbit orbit-b" /><div className="brand-hero-orbit orbit-c" />
      <div className="brand-hero-content"><p className="brand-eyebrow"><span /> INTELLIGENCE / ENGINEERED</p><h1><span className="brand-word-mask"><span className="brand-word" style={{animationDelay:"0ms"}}>Intelligence,</span></span><br /><em><span className="brand-word-mask"><span className="brand-word" style={{animationDelay:"110ms"}}>engineered</span></span></em> <span className="brand-word-mask"><span className="brand-word" style={{animationDelay:"190ms"}}>for</span></span><br /><span className="brand-word-mask"><span className="brand-word" style={{animationDelay:"270ms"}}>what comes next.</span></span></h1><p className="brand-hero-description">We build AI agents, search-ready strategies, intelligent websites and business process automation that help businesses move forward with clarity.</p><div className="brand-hero-actions"><Link href="/services" className="brand-demo-button">Explore DOFACLE <Arrow /></Link><Link href="/book-a-demo" className="brand-secondary-button">Book a Demo <Arrow /></Link></div></div>
      <HeroCards />
      <div className="brand-hero-bottom"><span>AI AGENTS · SEO · AI-POWERED WEBSITES · BUSINESS PROCESS AUTOMATION</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>
    <div className="brand-marquee" aria-label="DOFACLE services"><div>{Array.from({ length: 2 }, (_, i) => <span key={i}>AI AGENTS <b>✳</b> SEO <b>✳</b> AI-POWERED WEBSITES <b>✳</b> BUSINESS PROCESS AUTOMATION <b>✳</b> INTELLIGENT EXPERIENCES <b>✳</b></span>)}</div></div>
    <section className="brand-section brand-statement"><div className="brand-section-kicker">A DIFFERENT WAY FORWARD</div><p>{statementWords.map((word,index)=><span className="brand-statement-word" style={{transitionDelay:(index*18)+"ms"}} key={index}>{word} </span>)}</p></section>
    <section className="brand-section"><div className="brand-section-heading"><div><span className="brand-eyebrow">01 / THE APPROACH</span><h2>Technology, <em>with intent.</em></h2></div><p>Thoughtful systems. Clear experiences. Technology that earns its place.</p></div><div className="brand-card-grid three">{[{ tag:"01 / DESIGN",title:"Intelligent by design",body:"Start with people and the outcome. Make the intelligent path feel natural and easy to use."},{tag:"02 / ENGINEERING",title:"Layered and precise",body:"Bring the right models, workflows and interfaces together with care and clarity."},{tag:"03 / FOUNDATION",title:"Built for scale",body:"Create dependable digital foundations that can grow with changing needs and ambition."}].map(card=><article className="brand-glass-card" key={card.title}><span>{card.tag}</span><div className="brand-card-glyph">◇</div><h3>{card.title}</h3><p>{card.body}</p></article>)}</div></section>
    <section className="brand-why"><div className="brand-why-inner"><div><span className="brand-eyebrow light">02 / WHY DOFACLE</span><h2>Four capabilities.<br /><em>One connected approach.</em></h2><p>Focused services designed to work beautifully together.</p></div><div className="brand-stat-grid"><article><strong>4</strong><span>Core services</span><small>EDITABLE STATISTIC</small></article><article><strong>24/7</strong><span>Always-on agents</span><small>EDITABLE STATISTIC</small></article><article><strong>1</strong><span>Connected approach</span><small>EDITABLE STATISTIC</small></article></div></div></section>
    <section className="brand-section"><div className="brand-section-heading"><div><span className="brand-eyebrow">03 / SERVICES</span><h2>Built around <em>what matters.</em></h2></div><p>Four connected services. A more capable digital foundation.</p></div><div className="brand-service-list">{[{n:"01",title:"AI Agents",body:"Always-on assistance for conversations, enquiries and defined workflows.",href:"/services#ai-agents"},{n:"02",title:"SEO",body:"Help the right people discover your business when they are searching.",href:"/services#seo"},{n:"03",title:"AI-Powered Websites",body:"Modern digital experiences designed to communicate clearly and convert.",href:"/services#ai-websites"},{n:"04",title:"Business Process Automation",body:"Connect everyday tools and workflows to reduce repetitive manual work.",href:"/services#business-process-automation"}].map(row=><Link className="brand-service-row" href={row.href} key={row.n}><span>{row.n}</span><h3>{row.title}</h3><p>{row.body}</p><Arrow /></Link>)}</div></section>
    <section className="brand-section brand-vision"><div className="brand-vision-panel glass-panel"><div><span className="brand-eyebrow">04 / THE VISION</span><h2>Make the complex<br /><em>feel effortless.</em></h2></div><p>We imagine a world where useful intelligence is part of the everyday — helping people focus on the work only they can do.</p><Link className="brand-secondary-button" href="/vision">Explore our vision <Arrow /></Link></div></section>
    <section className="brand-section"><div className="brand-section-heading"><div><span className="brand-eyebrow">05 / PRODUCTS</span><h2>Ideas taking <em>shape.</em></h2></div><p>Our product portfolio is evolving. Details will be published when each offering is confirmed.</p></div><div className="brand-card-grid three">{[1,2,3].map(n=><article className="brand-glass-card placeholder-card" key={n}><span>PRODUCT 0{n} / EDITABLE PLACEHOLDER</span><div className="brand-placeholder-art">D<span>{n}</span></div><h3>Product title to be announced</h3><p>Product description and capabilities will be added when confirmed.</p></article>)}</div><div className="brand-inline-link"><Link href="/products">Explore products <Arrow /></Link></div></section>
    <section className="brand-section brand-case-study"><div className="brand-section-heading"><div><span className="brand-eyebrow">06 / FEATURED SUCCESS STORY</span><h2>Impact, told <em>with evidence.</em></h2></div><p>Approved customer stories will appear here. No client names or performance claims are published until verified.</p></div><article className="brand-case-panel glass-panel"><div><span>CASE STUDY / EDITABLE PLACEHOLDER</span><h3>Featured story title to be announced</h3><p>Add the confirmed challenge, approach and verified outcome when a case study is approved for publication.</p><Link href="/projects">View project placeholders <Arrow /></Link></div><div className="brand-client-placeholders">{Array.from({length:6},(_,i)=><span key={i}>CLIENT LOGO 0{i+1}</span>)}</div></article></section>
    <section className="brand-section"><div className="brand-section-heading"><div><span className="brand-eyebrow">07 / FEATURED PROJECTS</span><h2>Selected <em>work.</em></h2></div><p>Six project spaces ready for approved project details, visuals and outcomes.</p></div><div className="brand-card-grid three">{[1,2,3,4,5,6].map(n=><article className="brand-glass-card" key={n}><span>PROJECT 0{n} / EDITABLE PLACEHOLDER</span><div className="brand-placeholder-art">P<span>{n}</span></div><h3>Project title to be announced</h3><p>Project overview and verified results to be added.</p></article>)}</div><div className="brand-inline-link"><Link href="/projects">Explore all projects <Arrow /></Link></div></section>
    <section className="brand-section brand-insights"><div className="brand-section-heading"><div><span className="brand-eyebrow">06 / INSIGHTS</span><h2>Ideas worth <em>exploring.</em></h2></div><p>Editorial stories and perspectives will be published here as they are ready.</p></div><div className="brand-card-grid three">{[1,2,3].map(n=><article className="brand-glass-card" key={n}><span>ARTICLE 0{n} / PLACEHOLDER</span><h3>Insight title to be announced</h3><p>Short article summary to be added after editorial approval.</p><Link href="/innovation">Explore innovation <Arrow /></Link></article>)}</div></section>
    <section className="brand-final-cta"><span className="brand-eyebrow light">THE NEXT STEP STARTS HERE</span><h2>Have an idea?<br /><em>Let’s make it real.</em></h2><p>Tell us what you want to improve. We’ll help you explore the right way forward.</p><div><Link href="/book-a-demo" className="brand-demo-button">Book a Demo <Arrow /></Link><Link href="/contact" className="brand-secondary-button light-button">Discuss a Project <Arrow /></Link><Link href="/solutions" className="brand-text-link light-link">Explore Solutions <Arrow /></Link></div></section>
  </>;
}

function TechnologyTabs() {
  const [active, setActive] = useState("Reliability");
  const details: Record<string, string> = {
    Reliability: "Design for predictable behaviour, useful fallbacks and clear expectations. Systems should communicate what they can and cannot do.",
    Security: "Treat data protection, access boundaries and responsible handling as foundational design decisions, not afterthoughts.",
    Scalability: "Choose proportionate foundations that can evolve as usage, content and business needs change.",
    Usability: "Make powerful technology understandable through clear interfaces, helpful guidance and accessible interactions.",
  };
  return <div className="brand-tech-tabs"><div role="tablist" aria-label="Technology principles">{Object.keys(details).map(label=><button type="button" role="tab" aria-selected={active===label} className={active===label?"is-active":""} key={label} onClick={()=>setActive(label)}>{label}</button>)}</div><article role="tabpanel"><span className="brand-eyebrow">DESIGN PRINCIPLE / {active.toUpperCase()}</span><p>{details[active]}</p></article></div>;
}

function DetailPage({ page }: { page: Exclude<PageKey, "home" | "contact" | "demo"> }) {
  const data = pageData[page];
  return <main id="main-content" className="brand-main">
    <section className="brand-page-hero"><span className="brand-eyebrow">{data.eyebrow}</span><h1>{data.title}</h1><p>{data.description}</p><div className="brand-breadcrumb"><Link href="/">Home</Link><span>/</span><span>{data.eyebrow.split(" / ")[0]}</span></div></section>
    <section className="brand-section brand-detail-lead"><span className="brand-eyebrow">THE DOFACLE PERSPECTIVE</span><p>{data.lead}</p></section>
    <section className="brand-section"><div className="brand-card-grid three">{data.cards.map((card, i)=><article className="brand-glass-card" key={card.title}><span>{card.tag}</span><div className="brand-card-glyph">{String(i + 1).padStart(2, "0")}</div><h2>{card.title}</h2><p>{card.body}</p>{card.points && <ul>{card.points.map(point=><li key={point}>{point}</li>)}</ul>}{page === "products" && <Link href="/contact">Enquire about this product <Arrow /></Link>}</article>)}</div></section>
    {page === "services" && <section className="brand-section brand-service-detail-list">{[["ai-agents","AI Agents","AI agents can help manage repetitive conversations and assist defined workflows while keeping people in control."],["seo","SEO","Search engine optimisation makes your digital presence easier to discover through useful content and sound technical foundations."],["ai-websites","AI-Powered Websites","Responsive, conversion-focused websites with AI-enabled features where they create real value."],["business-process-automation","Business Process Automation","Connect routine business steps, tools and approvals to reduce repetitive manual work and improve process consistency."]].map(([id,title,body])=><article id={id} className="brand-service-detail glass-panel" key={id}><span className="brand-eyebrow">DOFACLE SERVICE</span><h2>{title}</h2><p>{body}</p><ul><li>Thoughtful strategy and clear scope</li><li>Responsive, user-centred experience</li><li>Ongoing refinement around your goals</li></ul><Link href="/contact" className="brand-secondary-button">Enquire <Arrow /></Link></article>)}</section>}
    {page === "technology" && <section className="brand-section"><div className="brand-section-heading"><div><span className="brand-eyebrow">THE EXPERIENCE STACK</span><h2>From information<br /><em>to impact.</em></h2></div></div><div className="brand-flow">{["Data","Models","Agents","Experiences"].map((step,i)=><div key={step}><span>0{i+1}</span><strong>{step}</strong>{i<3&&<Arrow/>}</div>)}</div><TechnologyTabs /></section>}
    {page === "ai" && <section className="brand-section brand-responsible"><div className="brand-vision-panel glass-panel"><div><span className="brand-eyebrow">RESPONSIBLE AI</span><h2>Useful intelligence.<br /><em>Human judgement.</em></h2></div><p>We value clear boundaries, privacy-aware design, thoughtful evaluation, transparent experiences and appropriate human oversight.</p></div></section>}
    <section className="brand-final-cta"><span className="brand-eyebrow light">LET’S EXPLORE WHAT’S POSSIBLE</span><h2>Make the next step<br /><em>clear.</em></h2><p>Start a conversation about AI agents, SEO, AI-powered websites or business process automation.</p><div><Link href="/book-a-demo" className="brand-demo-button">Book a Demo <Arrow /></Link><Link href="/contact" className="brand-secondary-button light-button">Contact DOFACLE <Arrow /></Link></div></section>
  </main>;
}

export function BrandPage({ page }: { page: PageKey }) {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(".brand-section, .brand-page-hero, .brand-why, .brand-final-cta, .brand-form, .brand-glass-card"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    elements.forEach(element => element.classList.add("brand-reveal"));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible", "is-lit");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    elements.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, [page]);
  if (page === "home") return <main id="main-content" className="brand-main"><HomePage /></main>;
  if (page === "contact" || page === "demo") return <main id="main-content" className="brand-main"><section className="brand-page-hero"><span className="brand-eyebrow">{page === "demo" ? "BOOK A DEMO / LET’S TALK" : "CONTACT / CONNECT WITH DOFACLE"}</span><h1>{page === "demo" ? "See what intelligent technology can make possible." : "Let’s talk about what comes next."}</h1><p>{page === "demo" ? "Tell us a little about your business and what you would like to explore. We’ll take it from there." : "Have a question, a challenge or an idea? We’d love to hear what you’re working towards."}</p><div className="brand-contact-email"><span>EMAIL</span><a href="mailto:dofacle@gmail.com">dofacle@gmail.com <Arrow /></a></div></section><section className="brand-section brand-form-section"><LeadForm kind={page} /><aside className="brand-contact-aside"><span className="brand-eyebrow">WHAT TO EXPECT</span><h2>A thoughtful<br /><em>first conversation.</em></h2><ol><li><span>01</span> We read your enquiry and understand the context.</li><li><span>02</span> We clarify the problem and what success could look like.</li><li><span>03</span> We discuss a practical next step — no pressure, no assumptions.</li></ol><p>Prefer email? <a href="mailto:dofacle@gmail.com">dofacle@gmail.com</a></p><div className="brand-placeholder-note">Phone, office address and social profiles — editable placeholders pending confirmation.</div></aside></section></main>;
  return <DetailPage page={page} />;
}

export function GlassDoorIntro() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 1150);
    return () => window.clearTimeout(timer);
  }, [pathname]);
  return visible ? <div className="brand-glass-doors" aria-hidden="true"><span /><span /></div> : null;
}
