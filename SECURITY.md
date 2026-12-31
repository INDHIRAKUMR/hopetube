# Security Policy

## Supported deployment
Security fixes should target the current default branch and the supported Node.js 20 / Next.js 15 foundation. Reassess this statement when dependencies are upgraded.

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
- Database-backed rate limiting with HMACed client identifiers; only the configured reverse-proxy `x-real-ip` header is trusted.
- Honeypot field for basic form spam mitigation.
- Separate least-privilege PostgreSQL runtime role; owner-account bootstrap uses a separate privileged connection.
- Transactional lead/content writes keep their audit events consistent.
- Security response headers and no powered-by header.
- No secrets committed; environment template only.
- CI runs `npm audit --audit-level=high`; the latest verified run reported zero vulnerabilities.
- CodeQL JavaScript/TypeScript analysis runs on pushes, pull requests, and weekly schedule.
- Dependabot proposes weekly npm and GitHub Actions dependency updates.

## Remaining security work
- Configure and verify trusted proxy IP headers.
- Review database grants and connection TLS for the actual provider.
- Add an operational retention/cleanup policy for rate-limit and audit records.
- Commit a dependency lockfile and switch CI/container installs to `npm ci`.
- Review GitHub Code Scanning findings after each CodeQL run and review Dependabot updates before merging.
- Commit a dependency lockfile and switch CI/container installs to `npm ci`.
- Evaluate a restrictive Content Security Policy after validating Next.js script/style requirements.
- CI tests cover the public lead API against PostgreSQL, same-origin rejection, consent validation/versioning, rate limiting, CMS safe rendering, and role capability helpers. CI also verifies that the runtime database role cannot insert privileged admin accounts.
- Still test session revocation, login/logout cookie behaviour, unauthenticated admin API denial, and full role boundaries in a deployed test environment.
- Review privacy, retention, and breach-response procedures.
- Obtain an independent security review before handling production customer data.

This document is not a security certification or a claim that production deployment has been hardened.
