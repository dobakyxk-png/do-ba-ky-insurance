# DBK Insurance — Implementation baseline

## Verified on 2026-12-23

- Repository contains a Vite + React + TypeScript MVP frontend.
- Vietnamese source encoding in `src/main.tsx` was repaired to UTF-8 and checked for common mojibake markers.
- A NestJS backend scaffold now exposes health, catalog, quote review, order intake, claim intake, AI handoff, and readiness indicator endpoints.
- PostgreSQL/Redis local infrastructure files, an initial SQL migration, environment template, API modules, and acceptance/owner-input documents were added.
- No Node.js/npm executable is available in the current runtime, so dependency installation, tests, and production build cannot be executed here.
- No PostgreSQL instance, Redis worker, payment sandbox, insurer API credential, Vercel session, or Chrome Debug session was verified.

## Engineering verdict

The repository is a credible UI plus API-contract scaffold, not an operational insurance marketplace. The quote, order, claim, and AI endpoints intentionally fail safe: they do not invent premiums, accept payment, issue policies, or answer from unapproved knowledge.

## Production gate

Do not label the system production-ready until real authentication/RBAC, approved insurer products and rates, quote calculation, payment/webhook verification, policy issuance, claim workflow, consent/audit, backup restore, security testing, legal approval, and UAT evidence are attached to the acceptance record.
