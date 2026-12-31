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
- Database-backed rate limiting.
- Honeypot field for basic form spam mitigation.
- Security response headers and no powered-by header.
- No secrets committed; environment template only.

## Remaining security work
- Configure and verify trusted proxy IP headers.
- Review database grants and connection TLS for the actual provider.
- Add an operational retention/cleanup policy for rate-limit and audit records.
- Complete dependency vulnerability scanning and scheduled updates.
- Test session revocation, role boundaries, CSRF/origin rejection, rate limiting, and unauthenticated access in a deployed test environment.
- Review privacy, retention, and breach-response procedures.
- Obtain an independent security review before handling production customer data.

This document is not a security certification or a claim that production deployment has been hardened.
