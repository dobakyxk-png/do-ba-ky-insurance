# DBK Insurance — Module acceptance matrix

| Module | Minimum acceptance evidence | Current repository status |
|---|---|---|
| Home, introduction, categories | Responsive pages, CMS content source, SEO metadata | UI prototype only; CMS pending |
| Product detail/search/compare | Approved product version, exclusions, source documents, server search | UI sample data; API catalog scaffold |
| AI advisor | Approved-document retrieval, citations, refusal outside corpus, staff handoff | UI-only response; RAG pending |
| Purchase/quote/payment | Server quote from approved rate card, idempotent order, verified webhook | Quote endpoint explicitly returns review-needed; payment pending |
| Policy/certificate/renewal | Issuer confirmation, secure document storage, reminder job, customer access control | Pending |
| Claims/CRM | Upload signed URL, status timeline, SLA, staff assignment, audit | Pending |
| Admin/CMS | MFA/RBAC, product/rate approval, content workflow, immutable audit | Visual preview only |
| Partner integrations | Versioned adapters, health status, retries, manual fallback configuration | Contract docs only |
| Security/legal/operations | Consent versions, encryption, backup restore, incident runbook, legal/UAT sign-off | Not verified |

## Release rule

A visual interaction or seed endpoint is not an acceptance pass for a production workflow. Each row requires evidence from an executable test or signed operational record before release approval.
