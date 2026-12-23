# DBK Insurance — Route and delivery map

## Public/customer routes

| Route | Purpose | Current evidence |
|---|---|---|
| `/` | Home, search, featured products, AI CTA | Vite MVP in `src/main.tsx` |
| `/gioi-thieu` | Company introduction | Content specification pending; add CMS-backed Next.js route |
| `/san-pham` and `/san-pham/:id` | Catalog and product detail | UI modal + Nest catalog scaffold |
| `/so-sanh` | Compare products | UI compare selection |
| `/tu-van-ai` | Approved-document advisor and handoff | UI chat only; RAG pending |
| `/mua-bao-hiem` | Quote, consent, order, payment | Quote endpoint is review-needed only; payment pending |
| `/boi-thuong` | Claim submission and tracking | Claim receipt scaffold; secure document upload pending |
| `/kien-thuc`, `/doi-tac`, `/lien-he` | CMS content and contact | Not yet implemented as routed pages |
| `/tai-khoan`, `/chinh-sach/*` | Customer account and legal pages | Not yet implemented as routed pages |

## Admin routes

`/admin` must be protected by MFA and RBAC before exposing products, rate cards, customers, payments, policies, claims, partners, commissions, reports, or CMS. The current admin preview is intentionally a visual demo only.
