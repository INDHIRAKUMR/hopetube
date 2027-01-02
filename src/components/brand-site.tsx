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
    eyebrow: "Products / Built around useful outcomes",
    title: "Purpose-built ideas. Thoughtful engineering.",
    description: "DOFACLE explores digital products that make intelligent work more accessible and everyday tasks easier to complete.",
    lead: "A useful product begins with a clear problem, a considered experience and dependable engineering. Product announcements will be made when an offering is ready to be explained accurately.",
    cards: [
      { tag: "PRODUCT PRINCIPLE 01", title: "Useful by design", body: "Start with a real user need and make the value understandable from the first interaction.", points: ["Clear purpose", "Simple user journeys", "Accessible experiences"] },
      { tag: "PRODUCT PRINCIPLE 02", title: "Connected by default", body: "Bring information, tools and workflows together where that connection creates practical value.", points: ["Thoughtful integrations", "Consistent information", "Useful automation"] },
      { tag: "PRODUCT PRINCIPLE 03", title: "Trustworthy in practice", body: "Build with reliability, privacy, security and human oversight as part of the product experience.", points: ["Clear system boundaries", "Responsible data handling", "Dependable operation"] },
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
      { tag: "SOLUTION 04", title: "Connected operations", body: "Bring business information and repeatable processes into clearer, more manageable workflows." },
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
      { tag: "03 / AI-POWERED WEBSITES", title: "A smarter digital presence.", body: "Modern websites that combine thoughtful design, clear messaging and AI-powered experiences where they add genuine value.", points: ["Responsive website experiences", "Conversion-focused structure", "AI-enabled features where appropriate"] },
      { tag: "04 / BUSINESS PROCESS AUTOMATION", title: "Less repetitive work. More momentum.", body: "Connect the tools and steps behind everyday operations to reduce manual hand-offs and make repeatable processes more consistent.", points: ["Workflow mapping and automation", "App and data integrations", "Approvals, notifications and reporting"] },
    ],
  },
  innovation: {
    eyebrow: "Innovation & Research / Practical exploration",
    title: "Curiosity, translated into useful progress.",
    description: "We explore emerging ideas with a practical question: how can this make an experience or workflow meaningfully better?",
    lead: "Innovation is not novelty for its own sake. It is a disciplined way to evaluate ideas, understand limitations and turn promising approaches into useful experiences.",
    cards: [
      { tag: "EXPLORATION AREA 01", title: "Agentic experiences", body: "Explore how task-focused agents can support people and workflows while keeping permissions and human decisions clear." },
      { tag: "EXPLORATION AREA 02", title: "Search and discovery", body: "Study how people find information and how useful content, structure and technology can make discovery easier." },
      { tag: "EXPLORATION AREA 03", title: "Human-centred AI", body: "Keep usability, transparency, privacy and appropriate human oversight central to intelligent experiences." },
    ],
  },
  projects: {
    eyebrow: "Projects / Demonstrations",
    title: "Ideas made tangible.",
    description: "Explore illustrative concepts that show how thoughtful design and connected technology can improve everyday work.",
    lead: "These demonstrations are concept work created to explain our approach. They are not presented as client engagements, production deployments or measured customer outcomes.",
    cards: [
      { tag: "CONCEPT 01 / CONNECTED WORKFLOW", title: "A clearer enquiry journey", body: "An illustrative flow for capturing requests, assigning ownership and making follow-up steps easier to understand." },
      { tag: "CONCEPT 02 / DIGITAL EXPERIENCE", title: "A more useful website", body: "A concept for bringing clear messaging, accessible navigation and focused actions into one coherent experience." },
      { tag: "CONCEPT 03 / OPERATIONAL SYSTEM", title: "Information into insight", body: "An illustrative view of how connected information can help a team understand status and decide what needs attention." },
    ],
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
          <Link className="brand-demo-button" href="/book-a-demo">Book a Demo <Arrow /></Link>
        </div>
      </div>
    </header>
    <nav className="brand-mobile-dock" aria-label="Mobile navigation">
      <Link href="/" aria-current={active("/") ? "page" : undefined}><span aria-hidden="true">⌂</span><small>Home</small></Link>
      <Link href="/services" aria-current={active("/services") ? "page" : undefined}><span aria-hidden="true">◇</span><small>Services</small></Link>
      <Link href="/solutions" aria-current={active("/solutions") ? "page" : undefined}><span aria-hidden="true">◎</span><small>Solutions</small></Link>
      <Link href="/projects" aria-current={active("/projects") ? "page" : undefined}><span aria-hidden="true">▤</span><small>Projects</small></Link>
      <button type="button" aria-expanded={open} aria-controls="brand-mobile-more-panel" aria-label={open ? "Hide more navigation links" : "Show more navigation links"} onClick={() => setOpen(v => !v)}><span aria-hidden="true">•••</span><small>More</small></button>
    </nav>
    {open && <div className="brand-mobile-backdrop" onClick={() => setOpen(false)}>
      <div id="brand-mobile-more-panel" className="brand-mobile-panel" onClick={event => event.stopPropagation()}>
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

function HomePage() {
  const statementWords = "DOFACLE turns intelligence into practical advantage. We connect AI, search, digital experiences and business workflows to help businesses work smarter and grow with clarity.".split(" ");
  const capabilities = [
    { number: "01", title: "AI agents", body: "Make customer conversations and repeatable workflows easier to manage, with clear human hand-off when it matters.", href: "/services#ai-agents", label: "Explore AI agents" },
    { number: "02", title: "Search visibility", body: "Build a stronger foundation for discovery through useful content, technical SEO and measurable improvements.", href: "/services#seo", label: "Explore SEO" },
    { number: "03", title: "Intelligent websites", body: "Create fast, responsive digital experiences that explain your value and guide visitors towards the next step.", href: "/services#ai-websites", label: "Explore websites" },
    { number: "04", title: "Process automation", body: "Connect tools, approvals and repeatable tasks to reduce manual hand-offs and make operations more consistent.", href: "/services#business-process-automation", label: "Explore automation" },
  ];
  return <>
    <section className="brand-hero">
      <div className="brand-hero-content">
        <p className="brand-eyebrow"><span /> DOFACLE / INTELLIGENCE, ENGINEERED</p>
        <h1>Make technology work <em>smarter.</em></h1>
        <p className="brand-hero-description">AI agents, search visibility, intelligent websites and business process automation — engineered around the way your business needs to move forward.</p>
        <div className="brand-hero-actions">
          <Link href="/book-a-demo" className="brand-demo-button">Book a Demo <Arrow /></Link>
          <Link href="/services" className="brand-secondary-button">Explore Services <Arrow /></Link>
        </div>
        <div className="brand-hero-trust"><span>BUILT AROUND REAL BUSINESS NEEDS</span><span>AI · DIGITAL · ENGINEERING</span></div>
      </div>
      <div className="brand-hero-visual" role="img" aria-label="Four connected DOFACLE capabilities">
        <div className="brand-visual-orbit orbit-one" />
        <div className="brand-visual-orbit orbit-two" />
        <div className="brand-visual-core"><span>D</span><small>INTELLIGENCE<br />IN MOTION</small></div>
        {capabilities.map((item, index) => <article className={"brand-visual-node node-" + (index + 1)} key={item.number}><span>{item.number}</span><strong>{item.title}</strong><small>{index === 0 ? "Understand & assist" : index === 1 ? "Discover & connect" : "Experience & convert"}</small></article>)}
      </div>
    </section>
    <section className="brand-section brand-statement">
      <div className="brand-section-kicker">A CLEARER WAY FORWARD</div>
      <p>{statementWords.map((word,index)=><span className="brand-statement-word" key={index}>{word} </span>)}</p>
    </section>
    <section className="brand-section brand-capabilities">
      <div className="brand-section-heading"><div><span className="brand-eyebrow">WHAT WE DO</span><h2>Three capabilities.<br /><em>One connected direction.</em></h2></div><p>Choose a focused service or bring them together around a larger business goal.</p></div>
      <div className="brand-card-grid four">{capabilities.map(item=><article className="brand-glass-card brand-capability-card" key={item.number}><span>{item.number} / CAPABILITY</span><div className="brand-card-glyph">{item.number}</div><h3>{item.title}</h3><p>{item.body}</p><Link href={item.href}>{item.label} <Arrow /></Link></article>)}</div>
    </section>
    <section className="brand-section brand-process">
      <div className="brand-section-heading"><div><span className="brand-eyebrow">HOW WE WORK</span><h2>From a real challenge<br /><em>to a useful outcome.</em></h2></div><p>Clear thinking first. Thoughtful engineering next. Progress that can be evaluated.</p></div>
      <div className="brand-process-grid">
        <article><span>01 / UNDERSTAND</span><h3>Find the opportunity.</h3><p>Understand the people, process and business problem before choosing a technology.</p></article>
        <article><span>02 / ENGINEER</span><h3>Build with purpose.</h3><p>Design and develop a solution around usability, reliability, accessibility and performance.</p></article>
        <article><span>03 / IMPROVE</span><h3>Keep making it better.</h3><p>Review how the experience works and identify the next practical improvement.</p></article>
      </div>
    </section>
    <section className="brand-section brand-vision">
      <div className="brand-vision-panel glass-panel"><div><span className="brand-eyebrow">OUR POINT OF VIEW</span><h2>Useful technology.<br /><em>Human direction.</em></h2></div><p>Good technology should make the next step clearer. We value transparent systems, thoughtful experiences and people staying in control.</p><Link className="brand-secondary-button" href="/about">Discover DOFACLE <Arrow /></Link></div>
    </section>
    <section className="brand-final-cta">
      <span className="brand-eyebrow light">START WITH A CONVERSATION</span>
      <h2>What could work<br /><em>better for you?</em></h2>
      <p>Tell us what you are trying to improve. We’ll help you explore a practical next step.</p>
      <div><Link href="/book-a-demo" className="brand-demo-button">Book a Demo <Arrow /></Link><Link href="/contact" className="brand-secondary-button light-button">Contact DOFACLE <Arrow /></Link></div>
    </section>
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
    {page === "projects" && <section className="brand-section"><Link className="brand-secondary-button" href="/work">Explore concept demonstrations <Arrow /></Link></section>}
    {page === "services" && <section className="brand-section brand-service-detail-list">{[["ai-agents","AI Agents","AI agents can help manage repetitive conversations and assist defined workflows while keeping people in control."],["seo","SEO","Search engine optimisation makes your digital presence easier to discover through useful content and sound technical foundations."],["ai-websites","AI-Powered Websites","Responsive, conversion-focused websites with AI-enabled features where they create real value."],["business-process-automation","Business Process Automation","Connect tools, approvals and repeatable tasks to reduce manual hand-offs and make operations more consistent."]].map(([id,title,body])=><article id={id} className="brand-service-detail glass-panel" key={id}><span className="brand-eyebrow">DOFACLE SERVICE</span><h2>{title}</h2><p>{body}</p><ul><li>Thoughtful strategy and clear scope</li><li>Responsive, user-centred experience</li><li>Ongoing refinement around your goals</li></ul><Link href="/contact" className="brand-secondary-button">Enquire <Arrow /></Link></article>)}</section>}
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
