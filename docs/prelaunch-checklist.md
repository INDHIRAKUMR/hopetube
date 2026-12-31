# DOFACLE — Pre-launch Acceptance Checklist

Do not announce a production launch until every applicable blocker below is resolved and evidenced.

## Product and content
- [ ] Owner validates service priorities, service scope, and operating geography.
- [ ] Company identity, public contact details, and official social profiles are verified.
- [ ] hello@dofacle.com is confirmed active and monitored, or replaced with a verified address.
- [ ] Client work, names, logos, testimonials, and outcome metrics have written publication approval and evidence.
- [ ] Concept demonstrations remain clearly labelled as illustrative.
- [ ] Final page copy and image/font usage rights are approved.

## Website and experience
- [ ] Review Home, Solutions, each service page, Work, About, Contact, 404, and mobile navigation.
- [ ] Check responsive layouts at small mobile, large mobile, tablet, laptop, and wide desktop.
- [ ] Complete keyboard-only and screen-reader smoke tests.
- [ ] Test visible focus, contrast, zoom/reflow, reduced motion, form labels, validation, and status announcements.
- [ ] Verify no horizontal overflow, broken links, console errors, or missing assets.
- [ ] Confirm canonical URLs, titles, descriptions, Open Graph previews, robots.txt, and sitemap.xml.

## Backend and data
- [ ] Provision production PostgreSQL and least-privilege runtime credentials.
- [ ] Apply the schema and verify backup/restore.
- [ ] Configure DATABASE_URL, DATABASE_SSL, RATE_LIMIT_SECRET, and SITE_URL in the host secret manager.
- [ ] Create owner and any additional admin users from a trusted terminal.
- [ ] Test login, logout, expiry, revocation, disabled users, and every role boundary.
- [ ] Verify draft preview, content create/edit/publish/unpublish/delete, and revision/audit records.
- [ ] Verify lead submission, validation, consent version, rate limits, honeypot, admin visibility, and status updates.
- [ ] Verify unauthenticated and wrong-role access to every admin endpoint is denied.
- [ ] Configure trusted reverse-proxy IP headers and verify rate limits across multiple clients.
- [ ] Decide retention and deletion processes for leads, sessions, rate-limit buckets, and audit logs.

## Integrations and legal
- [ ] Select and configure a transactional email/CRM provider if notifications are required.
- [ ] Test notification retries without losing persisted leads.
- [ ] Complete Privacy and Terms with legal review for actual processing and jurisdiction.
- [ ] Confirm phone/WhatsApp consent wording and data handling.
- [ ] Decide analytics approach and ensure no personal data enters analytics.

## Infrastructure and operations
- [ ] Select hosting provider and production deployment target.
- [ ] Configure domain DNS, TLS, reverse proxy/CDN, and secure environment variables.
- [ ] Verify /api/health behind the production proxy.
- [ ] Configure encrypted automated backups and perform a restore test.
- [ ] Configure uptime/error monitoring and restricted log access.
- [ ] Define incident response contact, escalation, and rollback steps.
- [ ] Commit and review a dependency lockfile; switch CI and container installs to `npm ci`.
- [ ] Complete dependency audit, production build, API integration tests, browser E2E, accessibility audit, and security review.
- [ ] Run the production container against the configured database and verify health, login, lead submission, and restart behaviour.
- [ ] Record deployed commit SHA and confirm rollback to the previous known-good release.

## Explicit current limitations
- No production deployment, database, notification provider, analytics provider, DNS/TLS setup, or monitoring account has been connected from this repository work.
- No package lockfile is committed yet; CI currently uses npm install.
- Media upload/storage UI and navigation/site-settings editor UI are not implemented.
- Home and service pages remain source-managed; CMS-managed pages render at /pages/[slug].
- Privacy and Terms are draft placeholders and must not be treated as final legal documents.
