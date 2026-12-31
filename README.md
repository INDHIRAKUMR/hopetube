# DOFACLE

DOFACLE is a technology and digital engineering company building intelligent digital products and business growth systems.

> We engineer digital experiences that make businesses more intelligent, capable and competitive.

## Project status

This repository was confirmed as the intended DOFACLE repository. It was empty at the start of implementation, so there was no existing application stack or source code to preserve.

The initial foundation uses:
- Next.js App Router
- TypeScript
- Tailwind CSS
- ESLint

The stack is a starting point, not a claim that production infrastructure, a CMS, authentication, a database, or lead delivery is configured.

## Local development

Requirements: Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Environment

No secrets or production credentials belong in source control. Future integrations must document their required environment variables in `.env.example` and validate them server-side.

## Engineering principles

- Inspect before changing; preserve existing behavior as the project grows.
- Build incrementally and verify each phase.
- Do not invent customers, case studies, credentials, metrics, or test results.
- Treat admin authorization, lead data, uploads, and secrets as security-sensitive.
- Keep `PROJECT_STATE.md` current with verified progress and known gaps.
