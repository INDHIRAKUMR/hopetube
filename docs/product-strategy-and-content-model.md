# DOFACLE — Product Strategy, Information Architecture & Content Model

**Status:** Phase 2 planning baseline  
**Date:** 2026-12-31  
**Scope:** Public website, enquiry journey, and future content-management system.

> This document records a reasoned planning baseline. Unknown company facts remain unverified and must not be published as facts.

## 1. Product definition

### Website mission
The DOFACLE website is the company's primary explanation, credibility, and enquiry platform. It must help visitors:
1. Understand what DOFACLE builds and the business problems it addresses.
2. Identify the capability relevant to their challenge.
3. Understand the approach, likely deliverables, dependencies, and limitations.
4. Evaluate credibility through genuine, attributable evidence.
5. Send a useful project enquiry without unnecessary friction.
6. Find company, contact, privacy, and legal information.

It must not become a generic technology catalogue, an unsubstantiated AI-agency landing page, or a SaaS dashboard template.

### Positioning
**Category:** Technology and digital engineering company.

**Core message:** “We engineer digital experiences that make businesses more intelligent, capable and competitive.”

**Positioning statement:** DOFACLE works with organisations that need better digital experiences, connected systems, or practical automation. It translates business challenges into considered digital strategy and engineered solutions spanning web products, AI-enabled workflows, integrations, and digital growth foundations.

**Primary promise:** Thoughtful engineering aligned to a real business need.

**Principles**
- Start with the problem and desired outcome, not a predetermined tool.
- Connect experience, engineering, and business operations.
- Prefer useful simplicity over unnecessary technical complexity.
- Make scope, assumptions, dependencies, and trade-offs understandable.
- Treat privacy, accessibility, maintainability, and security as product requirements.

Avoid unsupported guarantees such as “10x growth”, “instant results”, “fully autonomous”, or “rank #1”.

### Audience hypotheses
These are hypotheses for information architecture, not verified customer segments.

| Audience | Likely need | Content that helps |
|---|---|---|
| Business owners and founders | Better digital presence, a new product, or technology direction | Outcome-led service pages, process, scope guidance |
| Operations and functional leaders | Reduce repetitive work, connect tools, improve visibility | Automation examples, integration approach, human oversight |
| Marketing and growth leaders | Improve technical foundations, discoverability, and conversion | SEO and digital growth page, measurement approach |
| Product and technology leaders | Build or extend scalable applications | Engineering capabilities, architecture principles, delivery process |

Lead with the visitor's problem and outcome. Explain technical detail progressively.

### Initial service taxonomy
1. **Custom Web Engineering:** business websites, digital experiences, web applications, portals, frontend/backend engineering, APIs, integrations, performance, maintainability.
2. **AI & Workflow Automation:** AI-enabled experiences, assistants and agentic workflows where appropriate, process automation, integrations, human review, permissions, monitoring, fallback design.
3. **SEO & Digital Growth:** technical SEO, site structure, content discoverability, performance, conversion experience, analytics foundations, measured optimisation.
4. **Data, Analytics & Business Systems:** dashboards, reporting, data integration, workflow visibility, internal tools, operational applications.
5. **Technology Strategy & Digital Transformation:** discovery, solution evaluation, technical planning, architecture, integration planning, roadmaps.

The header should expose a small number of understandable solution groups. Detailed service taxonomy belongs on the Solutions page and its detail pages. Do not force five equally weighted navigation items into the header.

### Claims and proof policy
Until supported by evidence, do not publish named customers, partner badges, client logos, testimonials, project outcomes, performance metrics, team size, years of experience, certifications, awards, geographic coverage, response-time promises, uptime guarantees, or compliance certifications.

A concept must be labelled “Concept demo”, “Illustrative workflow”, or “Sample experience”. Never imply that a concept is a deployed client project. “Enterprise-grade” and “production-ready” claims require implementation evidence.

## 2. Sitemap and route plan

### Primary routes

| Route | Purpose and content hierarchy | Primary action |
|---|---|---|
| / | Proposition; business challenges; solution groups; interactive capability demo; approach; genuine evidence or labelled demos; engagement steps; FAQ; closing CTA | Start a project |
| /solutions | Challenge-led solution categories; fit guidance; related capabilities; process; FAQ | Explore a solution |
| /solutions/web-engineering | Problems; outcomes; website vs application scope; capabilities; deliverables; integrations; accessibility/performance/security principles; FAQ | Discuss a web project |
| /solutions/ai-automation | Use cases; workflow examples; integrations; human oversight; data/privacy; limitations; implementation stages; FAQ | Explore an automation idea |
| /solutions/seo-digital-growth | Discoverability; technical foundations; site structure; performance; measurement; realistic expectations; FAQ | Discuss digital growth |
| /solutions/data-business-systems | Data and workflow problems; dashboards; integrations; reporting; data quality/access; FAQ | Discuss a business system |
| /solutions/technology-strategy | Discovery; architecture and roadmap outputs; decision support; engagement fit; FAQ | Plan a discovery conversation |
| /work | Verified case studies when available; separately labelled concept demos; contextual explanation | Discuss a similar challenge |
| /about | Company purpose; approach; values in action; team only when verified; operating principles | Contact DOFACLE |
| /contact | Clear invitation; enquiry form; verified contact channels; privacy notice | Submit enquiry |
| /privacy | Data collected, purposes, legal basis where applicable, processors, retention, rights, contact, effective date | Read / contact |
| /terms | Website use, IP, disclaimers, liability, governing law only after legal confirmation, effective date | Read / contact |

### Optional routes — do not build by default
- /insights and /insights/[slug]: only with an editorial owner and sustainable publishing plan.
- /work/[slug]: when there are enough verified case studies to justify detailed pages.
- /industries/[slug]: only with a clear, evidence-backed industry focus.
- /careers: only when genuine vacancies and an application process exist.

Avoid thin placeholder pages created only to increase page count.

### Navigation
**Header:** DOFACLE wordmark → Home; Solutions → /solutions with a compact accessible panel; Work; About; Contact; one clear CTA labelled “Start a project”.

**Footer:** short company description; solution links; About, Work, Contact; Privacy and Terms; verified contact channels; official social profiles only after confirmation; dynamic copyright year.

Mobile navigation must support keyboard operation, clear open/close state, logical focus, and no hover-only interaction. Do not display empty social icons or unverified contact details.

### Internal linking
- Solution pages link to adjacent capabilities only where a real relationship exists.
- Every page offers a meaningful next step and a route to its parent or Solutions.
- Work items link to capabilities actually used and substantiated.
- Breadcrumbs reflect the true route hierarchy and remain accessible.
- Avoid dead ends, repetitive cross-links, and keyword-stuffed anchor text.

## 3. Visitor journeys

### Main journey: challenge to enquiry
1. Visitor arrives from search, referral, or direct navigation.
2. Home explains who DOFACLE helps, what it does, and the problems it addresses.
3. Visitor selects a challenge or solution area.
4. Detail page explains fit, approach, deliverables, limitations, and relevant demos.
5. Visitor evaluates genuine proof or a clearly labelled concept demo.
6. Visitor selects Start a project.
7. An accessible enquiry flow collects only useful first-conversation information.
8. A success state appears only after the server confirms the enquiry was stored.
9. Next-step messaging reflects the actual operating process; do not promise an unverified response deadline.

### Direct enquiry
Keep Contact accessible from header and footer. Do not force visitors through a funnel. Use a short form with optional progressive details, preserve values after validation errors, distinguish required and optional fields, and provide recoverable error states.

### AI/automation exploration
Start with a recognisable workflow problem rather than AI jargon. Show inputs, decision points, human approval, system actions, and exception handling. Explain required data/access and suitability limits. Invite the visitor to describe their process.

### Technical evaluator
Make engineering principles discoverable: integrations, architecture, accessibility, performance, security, maintainability, and handover. Publish technical evidence only when it is accurate and safe to disclose.

### Future content-owner journey
An authorised editor signs in; server-side authorization checks every privileged action; the editor drafts and previews; validation checks content, relationships, metadata, and media; publishing records who and when; revisions support correction/rollback; leads remain restricted. This is a future requirement, not an existing feature.

## 4. Enquiry and conversion design

### Form fields
**Required initially:** name, email, service/need selection, short challenge or desired-outcome description.

**Optional:** company, current website, phone, approximate scope, timeline, budget range (including “Not sure yet”), additional context.

Do not demand a phone number or budget merely to submit an enquiry.

### Consent
If phone/WhatsApp follow-up is offered, use a separate optional, unchecked consent control. Explain the permitted purpose and channels. Marketing consent must not be a condition of sending a project enquiry. Link the privacy notice. If consent is collected, retain the wording/version and timestamp. Confirm legal wording before launch.

### Submission and failure behaviour
- Client-side validation improves usability; server-side validation is authoritative.
- Normalize and validate email/phone values.
- Apply spam controls, rate limits, duplicate handling, and safe logging.
- Do not reveal whether another person's email or phone exists in the lead database.
- Persist the lead first; email/CRM notification is a separate retryable integration.
- Never silently discard a lead when notification delivery fails.
- Show success only after persistence is confirmed.
- On failure, explain the issue and preserve entered values where safe.

### Ethical conversion
No fake countdowns, fake scarcity, fabricated logos, preselected consent, deceptive button labels, or forced optional fields. Explain why information is requested. Publish response times only if the team can reliably meet them.

### Future measurement
Candidate events: solution view, work item view, primary CTA click, form start, validation error, submit success, submit failure. Select analytics only after privacy review. Never send names, email addresses, phone numbers, form contents, or other personal data to analytics.

## 5. Future CMS content model

This is a technology-neutral editorial model, not a database or CMS selection.

### Shared fields
Most public content entities should support:
- Stable ID, title, unique slug, summary.
- Structured body/ordered sections.
- Status: draft, review, published, archived.
- Created/updated timestamps and editor identity.
- Published timestamp and publisher identity.
- SEO title/description, canonical override only when justified.
- Open Graph title/description/image.
- Locale and ordering where needed.

Published content requires a valid slug, title, meaningful body, and required accessibility/SEO fields. Drafts must never leak through public routes, APIs, search indexes, sitemaps, or metadata.

### Entities

**Page**
- ID, title, slug, page type.
- Intro heading/summary; ordered typed sections.
- Primary and secondary CTA labels/targets.
- Shared editorial and SEO fields.

**Service**
- Name, slug, summary; business challenges; intended outcomes (not guaranteed metrics).
- Capabilities, deliverables, process steps, fit/not-fit guidance.
- Dependencies and assumptions; related services, FAQs, work items.
- Hero media and shared editorial fields.

**Capability / demonstration**
- Title, slug, problem context, demo type (interactive, visual, workflow, technical).
- Validated demo configuration; illustrative flag; limitations/assumptions.
- Related services, accessibility description, media.
- Never permit arbitrary executable scripts or untrusted HTML in demo configuration.

**Work item / case study**
- Title, slug; client name only when permission allows.
- Publication permission status; context, challenge, approach, delivered scope.
- Outcomes with metric value, unit, measurement period, source, and approval.
- Technology used only when accurate; media; related services.
- Concept-demo flag; evidence owner and review date.
- No client case study can be published without publication permission and evidence review. Concept demos remain visibly distinct.

**Testimonial**
- Quote; person name, role, organisation (optional and permission-controlled).
- Approval status/evidence/date; related work item; display permission.
- Never publish placeholder or fabricated testimonials. Obtain approval for anonymised presentation too.

**FAQ**
- Question, answer, topic, related services, sort order.

**Insight / article (optional)**
- Title, slug, author, summary, structured body, tags, related services.
- Publish/review dates, references, editorial review state.
- Do not activate without a genuine editorial owner.

**Team member (optional)**
- Display name, role, biography, photo, verified profile links, display permission.
- Publish only real people and approved biographies.

**Media asset**
- Storage key, original filename, MIME type, size, dimensions.
- Alt text, caption, credit, source URL, licence.
- Uploader, upload time, usage permission, derived variants.
- Require safe file validation, size limits, generated storage names, access control, image processing, and copyright/licence records.

**Navigation item**
- Label, typed destination, parent, order, visibility, new-tab flag (default false).

**Global settings**
- Approved brand description, verified contact/social links, default SEO/OG settings, CTA defaults, legal effective dates, locale/timezone, feature flags.
- Editors must not be able to inject scripts, arbitrary markup, or unsafe destinations.

**Lead — restricted operational record**
- ID, created/updated timestamps.
- Name, email, optional phone, organisation, optional website.
- Service interest, challenge description, optional scope/timeline/budget.
- Optional contact consent, consent text version and timestamp.
- Status (new, reviewing, qualified, in progress, closed, spam).
- Assignee, restricted internal notes, source page/campaign metadata.
- Notification status and retry metadata.
- Lead records are private; public APIs never return them. Internal notes are never exposed to submitters or analytics.

### Relationships
- Page ↔ Service: many-to-many.
- Service ↔ FAQ: many-to-many.
- Service ↔ Work item: many-to-many, published approved items only.
- Service ↔ Capability demo: many-to-many.
- Work item ↔ Testimonial: optional one-to-many, approval required.
- Content ↔ Media: many-to-many.
- Navigation item → typed public content reference, validated before publish.
- Lead → optional assigned admin user; source page stored as a safe route/reference.

### Editorial roles and audit
Initial roles for evaluation:
- **Owner/Admin:** users, settings, all content, leads, audit records.
- **Editor:** create/edit content and media; publishing permission separately granted.
- **Lead manager:** view/update permitted leads; no secrets or system settings.

Every privileged operation must be authorized server-side. Audit important events: sign-in, failed privileged access, publication, role changes, lead access/export, and settings changes. Restrict exports and avoid logging full lead payloads or credentials. Keep roles proportional to the actual team.

## 6. UX and accessibility requirements

### Information hierarchy
- One meaningful H1 per page.
- Headings describe content, not visual decoration.
- Start sections with visitor questions/problems, then explain capability.
- Concise, scannable paragraphs; explain specialist terms on first use.
- Use diagrams/demos only when they clarify better than text.
- Avoid repeating generic cards when editorial layouts, comparisons, timelines, or lists communicate better.

### Interaction
- Consistent primary action labels.
- Progressive disclosure for technical depth and optional fields.
- No unnecessary choices or hover-only controls.
- Touch-friendly controls and visible focus states.
- Respect reduced-motion preferences.
- Purposeful, non-blocking transitions.
- Clear loading, validation, success, and failure states.
- No autoplay audio/video or unexpected movement.

### Accessibility baseline
Target WCAG 2.2 AA:
- Semantic landmarks and heading order.
- Keyboard access, visible focus, logical focus order.
- Applicable text/UI contrast.
- Form labels, instructions, programmatically associated errors and status announcements.
- Meaningful alt text; decorative images have empty alt.
- Captions/transcripts for meaningful media.
- Reduced-motion support, responsive reflow, and zoom.
- Accessible navigation, dialogs, dropdowns, and mobile menu.

This target requires actual testing; this document does not establish conformance.

### Visual direction carried into Phase 3
- Premium light editorial system with warm neutral surfaces.
- Confident typography and disciplined spacing.
- Restrained brand accent; avoid generic gradients and glow effects.
- Visual storytelling through real imagery, custom diagrams, and interactive demonstrations.
- Distinctive page compositions rather than repetitive generic cards.
- Motion that clarifies state or relationships, not decoration alone.

Phase 3 must convert this into design tokens, type scale, grid, components, responsive rules, and interaction specifications. The initial homepage CSS is not a finished design system.

## 7. SEO and discoverability
For every indexable page:
- Unique human-readable title and meta description.
- Canonical URL policy and Open Graph metadata.
- One clear H1 and meaningful headings.
- Descriptive internal links.
- Publication-controlled indexability.
- Sitemap includes only canonical, published, indexable routes.
- Correct robots directives; no accidental blocking.
- Structured data only when the page qualifies and every field is accurate.
- Optimised images and useful alt text.

Do not create doorway pages, near-duplicate service pages, fake local addresses, unsupported “best” claims, or keyword-stuffed copy.

## 8. Pre-launch evidence and content checklist
Obtain and approve:
- Official company description and legal/business identity.
- Verified public contact email/phone and official social profiles.
- Actual operating geography and service availability.
- Approved logo, wordmark, and brand assets.
- Real team details, if people are named.
- Case studies, client publication permissions, and evidence for every outcome.
- Usage rights and explicit labels for concept demos and images.
- Privacy policy and terms reviewed against actual data flows and jurisdiction.
- Lead handling process and realistic response expectations.
- Launch language(s).

If an item is unavailable, omit it or label the content as a concept. Never turn an assumption into a fact.

## 9. Open owner decisions
1. Is hello@dofacle.com an active, monitored mailbox? The current homepage uses it as a placeholder.
2. Which phone/WhatsApp number and official social profiles may be published?
3. Which countries/regions does DOFACLE actively serve?
4. Which two or three service areas have first-launch priority?
5. Are there completed projects that may be published, with written permission?
6. English only, or additional launch languages?
7. Who edits/publishes content, and how many admin roles are genuinely needed?
8. Lead destination/process: CMS inbox, email notification, CRM, or combination?
9. Is phone/WhatsApp follow-up wanted, and what consent wording is approved?
10. What legal identity, registered address (if required), and governing-law details belong in legal pages?
11. Is an insights section maintainable, or should it remain out of initial launch?
12. Which analytics approach, if any, is approved under privacy requirements?

These questions do not block this planning baseline. They must be resolved before affected content or integrations go live.

## 10. Phase 2 acceptance and handoff

Phase 2 planning is documented when positioning, audience hypotheses, service taxonomy, routes, navigation, visitor journeys, enquiry principles, CMS entities/relationships/permissions, evidence rules, accessibility/SEO requirements, and open decisions are recorded.

**Outcome:** This document establishes a planning baseline. It does not mean the owner has validated every assumption, that the CMS exists, or that any form/integration is implemented.

**Next phase — Phase 3: Brand design system and responsive experience.**
Produce:
1. Brand foundations and design principles.
2. Colour, typography, spacing, grid, radius, border, elevation, and motion tokens.
3. Responsive breakpoints and page layout rules.
4. Header, footer, navigation, buttons, forms, content sections, media, and feedback-state specifications.
5. Distinct compositions for Home, Solutions, service detail, Work, About, and Contact.
6. Accessibility and interaction-state specifications.
7. Mobile, tablet, and desktop design QA checklist.

Do not start backend/database/CMS implementation in Phase 3. Do not claim production readiness.
