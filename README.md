# DOFACLE

DOFACLE is a technology and digital engineering company building intelligent digital products and business growth systems.

> We engineer digital experiences that make businesses more intelligent, capable and competitive.

## Repository status

This repository contains the DOFACLE public website, responsive design system, interactive capability demonstration, PostgreSQL-backed enquiry workflow, protected admin workspace, and structured CMS page editor.

**It is not yet production-ready.** A live database, deployment environment, verified contact channels, legal review, notification provider, and end-to-end production checks still need to be configured.

## Stack

- Next.js 15 App Router
- React 19
- TypeScript (strict)
- Tailwind CSS 4 (base integration; primary visual system is authored CSS)
- PostgreSQL via `pg`
- Zod request validation
- bcryptjs password hashing
- ESLint 9

## Local development

Requirements: Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Quality commands:

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run check
```

GitHub Actions runs these checks against an ephemeral PostgreSQL 16 database using a restricted application role, audits dependencies (`npm audit --audit-level=high`), then validates Docker Compose and builds the production container image. A scheduled CodeQL workflow analyses JavaScript/TypeScript, and Dependabot proposes weekly npm and GitHub Actions updates. The database-backed integration tests are skipped by a local `npm test` run unless `DATABASE_URL` and `TEST_DB_ADMIN_URL` are configured; CI provisions both. No lockfile is committed yet, so dependency installation currently uses `npm install` rather than the fully reproducible `npm ci`.

## Database and backend setup

1. Provision a managed PostgreSQL database.
2. Apply `database/schema.sql` using a migration/admin database role.
3. Apply `database/runtime-grants.example.sql` after replacing the database and runtime-role names. The app role must not own the schema and must not be able to create admin users.
4. Copy `.env.example` to `.env.local`. Configure `DATABASE_URL` with the least-privilege runtime account, `ADMIN_DATABASE_URL` with a separate privileged bootstrap connection, `DATABASE_SSL` if required, `RATE_LIMIT_SECRET` (at least 32 random characters), and `SITE_URL` (exact deployed origin, no trailing slash).
5. Configure the deployment proxy to overwrite a trusted `x-real-ip` header. The application ignores other forwarding headers; do not expose the origin directly to untrusted clients.
6. Create the first owner account from a secure terminal using the privileged bootstrap connection. Do not put credentials in source control or CI logs:

```bash
set -a
source .env.local
set +a
read -r -p "Admin email: " ADMIN_EMAIL
read -r -s -p "Admin password (16+ characters): " ADMIN_PASSWORD
echo
export ADMIN_EMAIL ADMIN_PASSWORD ADMIN_NAME="DOFACLE Owner" ADMIN_ROLE="owner"
npm run admin:create
unset ADMIN_PASSWORD
```

The bootstrap script requires `ADMIN_DATABASE_URL` and inserts a new account; it does not reset an existing password. The privileged connection is used only by this one-off script and must never be added to the web application environment. Avoid putting passwords in shell history or CI logs. Store production secrets in your hosting provider's secret manager.

Admin access: `/admin/login` and `/admin`. Protected APIs re-check the session and role on every request. Session cookies are HttpOnly, SameSite=Strict, Secure in production, and backed by revocable database sessions. Publishing and deletion are owner-only.

## Lead handling

The public enquiry endpoint is `POST /api/leads`. It validates input on the server, checks the request origin, applies a database-backed rate limit, and stores leads in PostgreSQL. Phone/WhatsApp consent is separate and optional.

No email/CRM notification provider is configured. Leads are stored in the admin workspace; notification status remains `not_configured`. Configure and test a real provider before promising email alerts. Do not log or send lead contents to analytics.

## Editorial workflow

The CMS provides a structured page editor (headings, paragraphs, lists, callouts, and approved CTA links), SEO title/description fields, draft preview, revision snapshots, audit events, and owner-controlled publishing. Published page entries render at `/pages/[slug]` through a safe block renderer; arbitrary HTML is not accepted. Other content types remain reserved in the data model until public renderers exist. The homepage and service pages remain source-managed in `src/app` and `src/data/services.ts`. Media metadata, navigation, and global settings have schema foundations but do not yet have upload/editor interfaces; media storage provider selection remains open.

## Legal and launch safeguards

- `/privacy` and `/terms` are explicit draft placeholders and noindex. They must be reviewed and completed before public launch.
- `hello@dofacle.com` must be confirmed as an active monitored mailbox before use. Do not publish unverified phone numbers, addresses, social accounts, customer names, metrics, or credentials.
- Work page items are clearly labelled illustrative concepts, not client case studies.
- Verify image/font licences before adding third-party assets.
- Configure domain DNS, TLS, backups, monitoring, error reporting, and rollback before launch.

## Project documentation

- `PROJECT_STATE.md` — verified progress, known gaps, and next actions.
- `docs/product-strategy-and-content-model.md` — positioning, sitemap, journeys, enquiry strategy, and future CMS model.
- `docs/design-system.md` — visual system, responsive rules, components, and accessibility QA.
- `database/schema.sql` — PostgreSQL schema.
- `database/runtime-grants.example.sql` — least-privilege application database grants.
- `docs/deployment-operations.md` — Docker Compose, bootstrap, deployment, backups, and operations runbook.
- `docs/prelaunch-checklist.md` — owner and production acceptance checks.
- `SECURITY.md` — implemented controls and outstanding security review items.

## Engineering principles

- Inspect before changing; preserve existing behaviour.
- Build incrementally and verify each phase.
- Do not invent customers, case studies, credentials, metrics, or test results.
- Treat admin authorization, lead data, uploads, and secrets as security-sensitive.
- Keep `PROJECT_STATE.md` current with verified progress and known gaps.
- <!-- Cloudflare production deployment trigger -->
