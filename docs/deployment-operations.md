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

- `DATABASE_URL`: application database connection string.
- `DATABASE_SSL`: enable only when the provider requires TLS with a valid certificate.
- `RATE_LIMIT_SECRET`: at least 32 cryptographically random characters; used to HMAC rate-limit identifiers, not to sign admin sessions. Rotating it resets existing rate-limit buckets.
- `SITE_URL`: exact public origin (scheme + host, no trailing slash).
- Trusted reverse proxy must overwrite `x-real-ip` for rate limiting. The application intentionally ignores `x-forwarded-for` and `cf-connecting-ip`; do not expose the origin directly to untrusted clients or allow them to supply this header.

Never put production secrets in Git, Docker images, build args, screenshots, or CI output.

## First deployment checklist

1. Provision PostgreSQL and a dedicated database/application role.
2. Apply `database/schema.sql` using a migration role.
3. Configure the application role with only required privileges.
4. Set all environment variables in the host secret manager.
5. Build the Docker image from the repository.
6. Deploy one application instance behind HTTPS.
7. Confirm `GET /api/health` reports database readiness.
8. Create the first owner account from a trusted terminal using `npm run admin:create`.
9. Sign in at `/admin/login`; verify owner-only publishing controls.
10. Submit a test enquiry using non-personal test data; verify persistence, admin visibility, status updates, and audit entries.
11. Verify rate limits, origin rejection, unauthenticated admin API denial, and role restrictions.
12. Complete legal content, contact-channel verification, notification integration, accessibility review, and browser testing before launch.

## Local Docker Compose

`compose.yaml` is a local/small-host starting point, not a complete high-availability production stack.

Set these values in a private `.env` file (never commit it):
- `POSTGRES_DB`
- `POSTGRES_USER`
- `POSTGRES_PASSWORD`
- `RATE_LIMIT_SECRET`
- `SITE_URL=http://localhost:3000`

Run:

```bash
docker compose up --build -d
```

Apply the schema inside the database container using a controlled administrative session:

```bash
docker compose exec -T database psql -U "$POSTGRES_USER" -d "$POSTGRES_DB" < database/schema.sql
```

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
