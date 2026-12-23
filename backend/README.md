# DBK Insurance API scaffold

NestJS API-first scaffold for the DBK Insurance marketplace. This is a non-production foundation: it exposes health, approved-catalog seed, quote review, order intake, claim intake, AI handoff, and readiness indicator endpoints.

## Endpoints

- `GET /api/v1/health`
- `GET /api/v1/catalog/products`
- `GET /api/v1/catalog/products?category=health|auto|home`
- `GET /api/v1/catalog/products/:id`
- `POST /api/v1/quotes`
- `POST /api/v1/orders`
- `POST /api/v1/claims`
- `POST /api/v1/ai/advisor/messages`
- `GET /api/v1/admin/readiness`

Quote and order services deliberately do not calculate customer premiums or issue policies without an approved rate card, verified payment, consent, insurer confirmation, and durable persistence.

## Required before production

Add Identity/Access, RBAC/MFA, PostgreSQL repositories and migrations, Redis workers, CMS workflow, payment webhooks with idempotency, secure document storage, insurer/TPA adapters, approved knowledge retrieval with citations, OpenAPI, contract tests, observability, backup/restore evidence, security testing, legal review, and UAT sign-off. Never use seed data for customer charging or policy issuance.
