# DBK Insurance — Deployment Evidence

## Executive verdict
The local DBK Insurance source is now committed locally and the target GitHub `main` branch was force-updated to the verified local commit. Frontend/backend builds, backend tests and API smoke checks pass. The requested Vercel deployment and domain replacement are **not verified or completed**. `acbi.com.vn` still serves the existing unrelated Vercel/Next.js consulting site and was deliberately not overwritten.

## Source and build evidence
- Local Git commit: `fe61f7dc94b5c32020ae68f29007e41e9492c2f5`.
- Remote: `https://github.com/dobakyxk-png/do-ba-ky-insurance.git`.
- Remote `refs/heads/main` verified as `fe61f7dc94b5c32020ae68f29007e41e9492c2f5` after force-with-lease push.
- Frontend `npm run build`: passed; Vite output generated in `dist/`.
- Backend `npm run build`: passed.
- Backend `npm test`: passed; 1 suite, 2 tests.
- Jest TypeScript transform was added in `backend/jest.config.cjs`; test script now uses it.

## Runtime/API evidence
Local NestJS runtime on port 4000 was started and verified:
- `GET /api/v1/health`: `{status:"ok", service:"dbk-insurance-api", version:"v1"}`.
- Catalog endpoint returned 3 approved seed products.
- Quote endpoint safely returned `needs_review`, `premiumVnd:null`, `source:no-approved-rate-card`.
- Order endpoint returned `awaiting_payment`; payment `not_configured`; policy `blocked_until_verified_payment`.
- Claims endpoint accepted intake only and returned no documents.
- Admin readiness explicitly reports seed-only/not-configured modules.
- AI endpoint refused unsupported grounded advice and required handoff.

## PostgreSQL/Redis
Docker Desktop was installed, but Docker daemon failed to start (`Docker Desktop is unable to start`; missing `docker_engine` named pipe). PostgreSQL/Redis container runtime and connectivity therefore remain **unverified**.

## GitHub/Vercel/domain evidence
- GitHub repository page responds HTTP 200 and now corresponds to the pushed commit, but no Vercel build/deployment status was independently verified.
- Vercel project page `https://vercel.com/dobaky/dbk-insurance` responds HTTP 200; project Git linkage/build result were not available as verified deployment evidence.
- `https://acbi.com.vn` and `https://www.acbi.com.vn` both respond HTTP 200 and still show the existing Next.js site title `Đỗ Bá Kỷ — Chuyên gia tư vấn Bảo hiểm Phi Nhân Thọ`, with `/_next/static/` assets. This is not the local DBK marketplace.
- Previously observed DNS: apex A `216.198.79.1`; `www` CNAME `af2b9d8f8ce473b3.vercel-dns-017.com`.
- DNS/domain was not changed because the current site would be overwritten without explicit owner confirmation and a verified replacement deployment.

## Production blockers
1. Vercel Git linkage/build/deployment URL is not verified.
2. `acbi.com.vn` remains on the current owner site; replacement approval and rollback plan are required.
3. Docker daemon failure leaves PostgreSQL and Redis unverified.
4. The code remains a scaffold: persistence, authentication/RBAC/MFA, approved insurer/rate-card data, payment integration, secure claims storage, grounded AI KB, observability and legal/UAT approvals are incomplete.
5. Backend dependency install reported 23 vulnerabilities (3 low, 11 moderate, 9 high); no force audit remediation was applied.

## Safe next action
Verify the Vercel project’s connected repository/branch and deploy commit `fe61f7dc94b5c32020ae68f29007e41e9492c2f5`. Only after successful deployment and explicit owner approval should `acbi.com.vn` be reassigned, followed by DNS, TLS, redirect, HTTP and live-content fingerprint checks.
