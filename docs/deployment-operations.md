# DOFACLE — Deployment & Operations Runbook

**Status:** Deployment configuration baseline; production deployment not performed.

## Deployment shape

Recommended initial topology:
- One stateless Next.js application container.
- Managed PostgreSQL service (preferred for production) or a separately operated PostgreSQL instance.
- TLS termination at the hosting platform or reverse proxy.
- CDN/static asset delivery through the hosting provider.
- Secret manager for database credentials and the rate-limit HMAC secret.
- Scheduled database backups with restore testing.
- Centralised logs and uptime/error monitoring.

Do not add a load balancer or multiple application replicas until traffic and availability requirements justify them. Sessions and leads are stored in PostgreSQL.

## Required environment

- `HYPERDRIVE`: Cloudflare binding configured in `wrangler.jsonc`; its connection string is supplied by the Hyperdrive service. This is the production Worker database connection.
- `DATABASE_URL`: optional local Node.js / Docker connection string. Do not configure it as a Worker secret when using Hyperdrive.
- `DATABASE_SSL`: local direct-connection option; Hyperdrive manages its upstream connection.
- `RATE_LIMIT_SECRET`: at least 32 cryptographically random characters; used to HMAC rate-limit identifiers, not to sign admin sessions. Rotating it resets existing rate-limit buckets.
- `SITE_URL`: exact public origin (scheme + host, no trailing slash).
- On Cloudflare Workers, rate limiting uses Cloudflare's edge-provided `cf-connecting-ip`; the app ignores `x-forwarded-for` and `x-real-ip` in production. For local non-production runs only, `x-real-ip` may be used behind a trusted local reverse proxy. Do not expose a self-hosted origin directly to untrusted clients or allow clients to supply proxy identity headers.

Never put production secrets in Git, Docker images, build args, screenshots, or CI output.

## First deployment checklist

1. Confirm the Supabase project, `dofacle_app` role, and schema are provisioned. For an existing database, apply `database/migrations/20270102-restrict-admin-user-updates.sql` as the database owner before deploying; it removes table-wide admin-account UPDATE access and grants only login-metadata updates.
2. Confirm the Cloudflare Hyperdrive configuration points to the Supabase Session Pooler using the restricted application role. Verify the effective grants with the database privilege checks in `tests/leads.integration.test.ts` in a staging environment.
3. Keep the `HYPERDRIVE` binding in `wrangler.jsonc` linked to the existing Hyperdrive configuration ID.
4. Add `RATE_LIMIT_SECRET` as a Cloudflare Worker secret (at least 32 random characters) and `SITE_URL=https://dofacle.com` as a Worker variable. Never commit either secret or the database connection string.
5. Build the Worker with `npx opennextjs-cloudflare build` and deploy it with `npx wrangler deploy` (or use the equivalent `npm run deploy` script from a trusted terminal).
6. Confirm `GET /api/health` reports database readiness.
7. Create the first owner account from a trusted one-off terminal using `ADMIN_DATABASE_URL` and `npm run admin:create`; never configure this privileged URL on the Worker.
8. Sign in at `/admin/login`; verify owner-only publishing controls.
9. Submit a test enquiry using non-personal test data; verify persistence, admin visibility, status updates, and audit entries.
10. Verify rate limits, origin rejection, unauthenticated admin API denial, and role restrictions.
11. Complete legal content, contact-channel verification, notification integration, accessibility review, and browser testing before launch.

## Local Docker Compose

`compose.yaml` is a local/small-host starting point, not a complete high-availability production stack.

Set these values in a private `.env` file (never commit it):
- `POSTGRES_DB`, `POSTGRES_USER`, and `POSTGRES_PASSWORD` for the database owner.
- `POSTGRES_APP_USER` and `POSTGRES_APP_PASSWORD` for the least-privilege application account.
- `RATE_LIMIT_SECRET` and `SITE_URL=http://localhost:3000`.

On a fresh volume, Compose initialisation creates the runtime role, applies the schema, and grants only the required permissions. Run:

```bash
docker compose up --build -d
```

The database is not published on the host port. The web container receives only the runtime account. Existing volumes do not rerun initialisation scripts; apply migrations and grants using a controlled database-admin session.

To create the first local admin, open a shell in the web container and run the bootstrap script with the database-owner connection. Use URL-safe database passwords and enter secrets interactively:

```bash
docker compose exec web sh
read -r -s -p "Database owner password: " DB_ADMIN_PASSWORD
echo
export ADMIN_DATABASE_URL="postgresql://dofacle_admin:${DB_ADMIN_PASSWORD}@database:5432/dofacle"
unset DB_ADMIN_PASSWORD
read -r -p "Admin email: " ADMIN_EMAIL
read -r -s -p "New admin password (16+ characters): " ADMIN_PASSWORD
echo
export ADMIN_EMAIL ADMIN_PASSWORD ADMIN_NAME="DOFACLE Owner" ADMIN_ROLE="owner"
node scripts/create-admin.mjs
unset ADMIN_PASSWORD ADMIN_DATABASE_URL
exit
```

Replace the database name and role if you changed the example values. The privileged URL exists only in this one-off container shell and is not part of the web service environment.

The Docker health check requires a configured, reachable database. The app port is bound to loopback; put a trusted HTTPS reverse proxy in front of it.

## Backups and recovery

- Enable automated encrypted PostgreSQL backups and point-in-time recovery where supported.
- Define retention based on business/legal requirements; no retention period is assumed here.
- Test a restore into a separate environment before launch and periodically thereafter.
- Keep deployment images immutable and record the deployed commit SHA.
- Roll back by redeploying the last known-good image. Apply database migrations using backward-compatible expand/contract steps; do not assume application rollback can reverse destructive schema changes.

## Monitoring and operations

Monitor:
- Application availability and `/api/health`.
- HTTP 5xx rates, latency, and error trends.
- Database connection saturation, storage, slow queries, backup status.
- Failed login volume, rate-limit events, and unusual admin activity.
- Lead submission failures and notification status once a provider is configured.

Do not log passwords, session tokens, full lead payloads, or internal notes. Restrict access to operational logs. Establish an incident contact and escalation procedure before launch.

## Unconfigured items

- No hosting provider or production deployment target has been selected.
- No DNS/TLS configuration has been verified.
- No production database, backup schedule, monitoring provider, or error-reporting provider has been connected.
- No transactional email/CRM provider is configured; leads are stored in the admin database only.
- No production smoke test, load test, restore test, or external security review has been completed.

## Database maintenance

Schedule cleanup using the hosting provider's scheduler or a controlled maintenance job. Example starting point (confirm retention policy before enabling):

```sql
DELETE FROM request_rate_limits
WHERE window_started_at < now() - interval '2 days';

DELETE FROM admin_sessions
WHERE expires_at < now() - interval '30 days'
   OR revoked_at < now() - interval '30 days';
```

Do not apply an audit-log or lead-retention deletion schedule until the business has approved the applicable retention and legal requirements. Record maintenance jobs and monitor their outcomes.
