# DBK Insurance — Deployment & handover

## Current verified state

- Frontend source: `src/main.tsx`, `src/styles.css`.
- Product/architecture/API/database/checklist documents are in `docs/`.
- No production backend, PostgreSQL, Redis, payment credentials, insurer credentials, or Vercel deployment token is present in this workspace.
- Node/npm was probed in this runtime and is unavailable (`npm`/`node` not found), therefore no build result is claimed.

## Vercel deployment path

1. Connect the repository to the `dobaky` Vercel account/project.
2. Set framework preset to Vite for the current MVP, or Next.js after migration.
3. Configure build command `npm run build`, output directory `dist` for Vite.
4. Add only non-secret public variables to the web project; keep API secrets in backend secret manager.
5. Add preview and production domains, then run smoke tests.
6. Verify HTTPS, SEO metadata, responsive layouts, quote CTA, compare selection, AI disclaimer, and admin route.

## Production gate

Do not promote until backend APIs, auth/RBAC, catalog approval workflow, payment webhooks, policy issuance, claims, audit logs, backup restore, legal review, security testing, and UAT sign-off are attached to the release record.
