# DOFACLE — Brand Design System

**Version:** 1.0 planning specification  
**Status:** Refined implementation baseline; cross-device visual QA pending  
**Source of truth:** Product strategy in `docs/product-strategy-and-content-model.md`

## Brand character
Precise, intelligent, considered, quietly confident, human, and commercially aware. The visual identity should feel like an independent engineering studio with the discipline of a product company—not a generic AI startup or theme marketplace.

## Design principles
1. **Clarity before spectacle:** layout and typography explain the offer before motion or decoration.
2. **Editorial confidence:** strong type, asymmetry, deliberate whitespace, and clear reading rhythm.
3. **Useful contrast:** pearl surfaces, confident ink, and a restrained cobalt signal colour.
4. **Evidence over ornament:** diagrams and demonstrations must explain a capability; no decorative fake dashboards.
5. **One obvious next action:** conversion actions are consistent and never deceptive.
8. **Glass with restraint:** use translucent glass for navigation and meaningful grouped surfaces, not as a default wrapper for every section.
6. **Responsive by composition:** each breakpoint gets an intentional layout, not a squeezed desktop grid.
7. **Accessible by default:** keyboard, contrast, focus, reduced motion, labels, and semantic structure are requirements.

## Colour tokens
| Token | Value | Use |
|---|---|---|
| Ink | #171B2B | Main text and headings |
| Ink muted | #626B7D | Secondary text and supporting copy |
| Pearl | #F4F5F8 | Main canvas |
| Paper | #FBFBFD | Elevated and quiet surfaces |
| White | #FFFFFF | Glass highlights and content surfaces |
| Line | rgba(43,57,102,.12) | Borders and separators |
| Cobalt | #3348B8 | Primary brand accent and links |
| Cobalt light | #586BD2 | Secondary accent and restrained emphasis |
| Error | #A33D32 | Errors only |
| Success | #2F6B45 | Confirmed success only |

Do not use lime as body text on a light surface. Maintain WCAG contrast for all text and controls. Colour is never the only way to communicate state.

## Typography
- Display: system sans stack with tight tracking and restrained line length; use a variable display face only after licensing and loading strategy are confirmed.
- Body: system sans stack for reliable rendering and fast initial load.
- Display scale: clamp-based hero 3.4–7.4rem; section heading 2.4–4.6rem; page title 3–6rem.
- Body: 1rem base, 1.65–1.8 line-height; small labels 0.68–0.78rem with uppercase tracking.
- Keep paragraphs near 60–70 characters per line where practical.
- Avoid excessive uppercase and long all-caps paragraphs.

## Layout and spacing
- Content max width: 1320px.
- Wide editorial grid: 12 columns on large desktop; 8 on tablet; 4 on mobile.
- Desktop side gutters: clamp(24px, 5vw, 80px).
- Tablet gutters: 28–36px; mobile: 20–24px.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 88, 120, 160px.
- Section vertical spacing: 88–144px desktop, 64–88px tablet, 52–72px mobile.
- Content width variants: prose 680px; standard 920px; wide 1320px.

## Shape, borders, and depth
- Buttons: pill radius.
- Editorial panels: 18–28px radius only when grouping is meaningful.
- Cards: prefer open layouts and separators; use bordered surfaces selectively.
- Border: 1px solid Line.
- Shadows: rare, soft, low-opacity; no floating-card stacks or heavy glassmorphism.
- Do not add blur/glow gradients as a substitute for composition. Ambient background animations, floating decorative objects, and continuously moving marquees are not part of the public brand experience.

## Motion
- Default duration: 160–240ms; larger transitions 300–450ms.
- Easing: cubic-bezier(.2,.7,.2,1).
- Motion should communicate hover, focus, disclosure, or a meaningful diagram state.
- Respect prefers-reduced-motion; no scroll hijacking, autoplay, or parallax essential to comprehension.

## Responsive behaviour
- Small: <= 640px. Single-column composition, stacked actions, mobile menu, no horizontal overflow.
- Medium: 641–1024px. Two-column only when text remains readable; navigation may collapse early.
- Large: >= 1025px. Full editorial grid and desktop navigation.
- Very wide: >= 1440px. Keep content constrained; do not stretch body text.

## Core components
- Header: wordmark, compact navigation, single CTA; sticky only if it improves wayfinding.
- Mobile navigation: a fixed, bottom-centred glass dock with a small set of primary destinations and a separate expandable list for the remaining routes; keep the Book a Demo action visible in the top header.
- Mobile navigation: explicit button, expanded state, Escape support, focus management, aria-expanded/controls.
- Buttons: primary lime, secondary outlined, text link; clear hover/focus/disabled states.
- Section heading: eyebrow + headline + optional explanatory paragraph.
- Service index: editorial numbered rows, not a wall of identical cards.
- Service detail: problem, outcomes, capabilities, delivery, fit/limitations, related links.
- Demonstration: labelled illustrative interaction with keyboard-accessible controls and explanatory output.
- Forms: visible labels, required/optional cues, inline errors, consent separate from marketing.
- Footer: compact site map, verified contact only, legal links.
- Status: text + icon/shape; never colour alone.

## Accessibility checklist
- WCAG 2.2 AA is the target.
- Semantic landmarks and one meaningful H1 per route.
- Keyboard-operable navigation and controls; visible focus.
- Contrast tested for text, controls, and focus rings.
- Labels, help text, and field errors programmatically associated.
- Announce async status changes.
- Reduced-motion styles.
- Images have useful alt or empty alt when decorative.
- 200% zoom and mobile reflow checked.
- No hover-only content or colour-only status.

## Page composition rules
- Home: proposition, business tension, capabilities, interactive illustration, approach, proof/demo, CTA.
- Solutions: challenge-led index, clear service grouping, selection guidance.
- Service detail: problem → fit → approach → deliverables → dependencies → next step.
- Work: verified projects and concept demonstrations in visibly separate groups.
- About: purpose and working principles; people only when verified.
- Contact: concise invitation and accessible enquiry route; don't invent contact details.
- Legal: actual approved policy text only; draft placeholders must not be presented as legal advice or final policy.

## QA gates
At each viewport, inspect line length, heading wraps, tap target spacing, navigation, overflow, focus visibility, contrast, reduced motion, form errors, and empty/loading states. A design token specification is not proof of WCAG conformance; run automated and manual audits.
