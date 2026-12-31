export type Service = {
  slug: string;
  number: string;
  eyebrow: string;
  title: string;
  summary: string;
  intro: string;
  challenges: string[];
  capabilities: string[];
  deliverables: string[];
  approach: string[];
  fit: string;
  considerations: string[];
};

export const services: Service[] = [
  {
    slug: "web-engineering",
    number: "01",
    eyebrow: "Digital products",
    title: "Custom web engineering",
    summary: "Websites and applications shaped around the way your business actually works.",
    intro: "A digital experience should make the next step easier—for your customers, your team, and the business behind it. We bring product thinking and engineering together to create purposeful web experiences.",
    challenges: ["A website that no longer reflects the business", "Manual or disconnected customer journeys", "An application idea without a clear technical path"],
    capabilities: ["Business websites and digital experiences", "Web applications, portals, and internal tools", "Frontend and backend engineering", "API integrations and system connections", "Performance, accessibility, and maintainability"],
    deliverables: ["Discovery and requirements outline", "Information architecture and experience direction", "Responsive interface and application engineering", "Integration and technical documentation", "Testing and handover plan"],
    approach: ["Understand the users, business process, and constraints", "Define the smallest useful product scope", "Design and engineer in reviewable increments", "Test, document, and plan the next iteration"],
    fit: "A good fit when a digital experience or application needs to solve a clearly understood business problem. The right scope depends on users, integrations, content, and operational constraints.",
    considerations: ["Third-party services may require separate accounts or fees.", "Data migration and legacy integrations need discovery.", "Hosting, support, and ongoing optimisation are scoped separately."]
  },
  {
    slug: "ai-automation",
    number: "02",
    eyebrow: "Intelligent workflows",
    title: "AI & workflow automation",
    summary: "Connect people, information, and systems to remove repetitive work responsibly.",
    intro: "AI is useful when it improves a real workflow. We explore where automation can assist, where people should remain in control, and how systems can work together safely.",
    challenges: ["Repetitive work across disconnected tools", "Information that is difficult to find or act on", "Manual hand-offs and inconsistent processes"],
    capabilities: ["AI-enabled website experiences", "Assistants and task-focused agent workflows", "Workflow automation and integrations", "Knowledge retrieval and information experiences", "Human review, permissions, and exception handling"],
    deliverables: ["Workflow discovery and suitability assessment", "Process map and integration plan", "Prototype or proof of concept where appropriate", "Human-approval and fallback design", "Monitoring and operational handover recommendations"],
    approach: ["Map the current process and failure cases", "Assess data, permissions, risk, and expected value", "Prototype the smallest useful workflow", "Add human controls, observability, and fallback paths"],
    fit: "A good fit when the workflow is repeatable, its inputs and outcomes can be defined, and the business can provide appropriate system access and process ownership.",
    considerations: ["AI outputs can be wrong and may require human review.", "Sensitive data and model-provider terms need careful assessment.", "Automation should not be used where deterministic rules are safer."]
  },
  {
    slug: "seo-digital-growth",
    number: "03",
    eyebrow: "Discoverability",
    title: "SEO & digital growth",
    summary: "Build the technical and experience foundations that help the right people find and use your business.",
    intro: "Search visibility is built on useful information, sound technical foundations, and a site that helps visitors take meaningful action. We focus on the foundations that can be measured and improved.",
    challenges: ["Important pages are hard to discover", "Technical issues undermine crawling or performance", "Traffic and enquiries are not connected to useful measurement"],
    capabilities: ["Technical SEO foundations", "Site structure and internal linking", "Metadata and structured content", "Performance and Core Web Vitals improvements", "Analytics and conversion measurement planning"],
    deliverables: ["Technical and content structure review", "Prioritised issue register", "Page and metadata recommendations", "Implementation support where scoped", "Measurement and iteration plan"],
    approach: ["Understand audience, search intent, and business goals", "Review crawlability, structure, and experience", "Prioritise fixes by impact and effort", "Measure changes and iterate without ranking guarantees"],
    fit: "A good fit when the website has a clear audience and business purpose and the team can maintain useful, accurate content.",
    considerations: ["Search engines control ranking systems and timing.", "No responsible provider can guarantee a specific ranking.", "Results depend on competition, content, authority, and implementation."]
  },
  {
    slug: "data-business-systems",
    number: "04",
    eyebrow: "Operational clarity",
    title: "Data & business systems",
    summary: "Turn fragmented information into connected workflows and useful decision support.",
    intro: "Teams make better decisions when information is consistent, timely, and presented in context. We help shape dashboards and connected systems around the decisions people need to make.",
    challenges: ["Reporting spread across multiple sources", "Manual data consolidation", "Operational work without a shared view of status"],
    capabilities: ["Business dashboards and reporting", "Data and API integration", "Internal tools and operational applications", "Workflow visibility and status tracking", "Data quality and access design"],
    deliverables: ["Decision and reporting requirements", "Data-source and integration map", "Dashboard or workflow prototype", "Implementation and validation plan", "Documentation and handover"],
    approach: ["Identify decisions and the data required", "Review source quality, ownership, and access", "Design the smallest useful shared view", "Validate with users and document limitations"],
    fit: "A good fit when the data sources, owners, and decisions can be identified and the organisation can agree on definitions and access.",
    considerations: ["Poor source data cannot be fixed by visualisation alone.", "Sensitive data requires appropriate access and retention controls.", "Integration scope depends on source-system APIs and permissions."]
  },
  {
    slug: "technology-strategy",
    number: "05",
    eyebrow: "Direction before delivery",
    title: "Technology strategy",
    summary: "Make clearer technology decisions before committing time and budget to implementation.",
    intro: "The most valuable first step is sometimes not writing code. A focused discovery process can clarify the problem, compare options, expose risks, and create a realistic path forward.",
    challenges: ["A promising idea with uncertain scope", "Too many technology choices and dependencies", "A legacy process that needs a staged improvement plan"],
    capabilities: ["Product and technical discovery", "Solution and platform evaluation", "Architecture and integration planning", "Delivery roadmap and prioritisation", "Digital transformation guidance"],
    deliverables: ["Problem and stakeholder summary", "Options with trade-offs and assumptions", "High-level solution architecture", "Prioritised roadmap", "Risks, dependencies, and next-step recommendations"],
    approach: ["Frame the business outcome and constraints", "Understand users, systems, and dependencies", "Compare options using explicit trade-offs", "Agree on a staged and measurable next step"],
    fit: "A good fit when the business needs clarity before a major build, integration, or technology change.",
    considerations: ["Discovery recommendations depend on access to stakeholders and systems.", "A roadmap is not a fixed delivery quote unless scope is separately agreed.", "Independent legal, compliance, or specialist audits may be required."]
  }
];

export const getService = (slug: string) => services.find((service) => service.slug === slug);
