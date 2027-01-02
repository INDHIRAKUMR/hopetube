# Security Policy

## Supported deployment
The application currently targets Node.js 22 and Next.js 15, with Cloudflare Workers/OpenNext as the primary deployment path. Security fixes should be validated against the active deployment branch and the production configuration.

## Reporting a vulnerability
Do not publish credentials, customer data, or exploit details in public issues. Use GitHub's private vulnerability reporting for this repository if enabled, or contact the repository owner through a verified private channel.

## Security controls in this codebase
- Server-side Zod validation for public lead and admin mutations.
- Parameterised SQL queries.
- Password hashing with bcryptjs.
- Opaque random admin session tokens stored only as SHA-256 hashes in PostgreSQL.
- HttpOnly, SameSite=Strict cookies; Secure in production.
- Server-side role checks on protected admin endpoints.
- Owner-only content publishing and deletion.
- Same-origin checks for state-changing requests.
- Database-backed rate limiting with HMACed client identifiers; production trusts Cloudflare's edge-provided `CF-Connecting-IP` header and ignores client-supplied `X-Real-IP` and `X-Forwarded-For`.
- Honeypot field for basic form spam mitigation.
- Separate least-privilege PostgreSQL runtime role; runtime updates to admin accounts are limited to login metadata.
- Transactional lead/content writes keep their audit events consistent.
- Security response headers and no powered-by header.
- No secrets committed; environment template only.
- CI runs `npm audit --audit-level=high` on pushes to the deployment branch and main.
- CodeQL JavaScript/TypeScript analysis runs on pushes and pull requests to main, and weekly.
- Dependabot proposes weekly npm and GitHub Actions dependency updates.

## Remaining security work
- Verify the Cloudflare Hyperdrive binding, production secrets, custom domain, and edge headers in the live Worker environment.
- Review database grants and connection TLS against the actual provider.
- Add an operational retention/cleanup policy for rate-limit and audit records.
- Commit a dependency lockfile and switch CI/container installs to `npm ci`.
- Review GitHub Code Scanning findings after each CodeQL run and review Dependabot updates before merging.
- Evaluate a restrictive Content Security Policy after validating Next.js script/style requirements.
- CI tests cover the public lead API against PostgreSQL, same-origin rejection, consent validation/versioning, rate limiting, CMS safe rendering, role capability helpers, and restrictions on runtime admin-account privileges.
- Still test session revocation, login/logout cookie behaviour, unauthenticated admin API denial, and full role boundaries in a deployed test environment.
- Review privacy, retention, and breach-response procedures.
- Complete and approve the privacy notice and terms before public launch.
- Obtain an independent security review before handling production customer data.

This document is not a security certification or a claim that production deployment has been hardened.
