# DBK Insurance — Inputs required from owner

The following cannot be safely fabricated and are required before production implementation or deployment:

1. Legal entity, insurance brokerage/agency permissions, privacy notice, terms, consent wording, retention rules, and approved claims workflow.
2. Approved insurers, product versions, exclusions, benefit limits, rate cards, commission rules, effective dates, and source documents.
3. API/sandbox credentials and webhook specifications for insurers, payment providers, SMS/OTP, email, Zalo OA, TPA, CRM, and secure storage.
4. Brand kit: logo source, font/license, approved colors, domain, SEO copy, support phone/email, office/legal details.
5. Roles, approval matrix, SLA definitions, admin MFA/SSO decision, and support escalation roster.
6. Hosting decisions: Vercel project, backend runtime, PostgreSQL/Redis/storage providers, secret manager, monitoring, backup/PITR and recovery objectives.
7. UAT scenarios, test accounts, test payment methods, legal/security reviewers, and acceptance signatories.

No production admin credential is stored in this repository. Provision it through the selected identity provider or secret manager.
