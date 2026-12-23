# DBK Insurance — Deployment Evidence

## Verdict
The requested replacement deployment of the local Vite/NestJS DBK Insurance source was **not completed**. The live domain remains an existing Vercel/Next.js site and is not evidence of the local marketplace source.

## Verified evidence
- `https://acbi.com.vn`: HTTP 200, `server: Vercel`.
- Live title: `Đỗ Bá Kỷ — Chuyên gia tư vấn Bảo hiểm Phi Nhân Thọ`.
- Live fingerprint: Next.js assets under `/_next/static/`; page contains `Đỗ Bá Kỷ`, phone `0383.466.666`, and consulting-site routes.
- GitHub repository: https://github.com/dobakyxk-png/do-ba-ky-insurance
- Latest GitHub commit checked: `37662e7aa7d3dbf133ee7e6b520ceaf2a396034e`; repository tree remains Next.js-oriented (`next.config.mjs`, `baohiem`, etc.) and does not contain the complete local Vite/NestJS source.
- DNS previously verified: apex A `216.198.79.1`; `www` CNAME `af2b9d8f8ce473b3.vercel-dns-017.com`.

## Actions attempted
1. Inspected the authenticated GitHub and Vercel browser sessions.
2. Opened GitHub upload for `main` and supplied the local project files.
3. Attempted to commit the upload with message `Deploy DBK Insurance Vite frontend`.
4. GitHub returned HTTP 400; no new commit was created.

## Blockers
- `node`, `npm`, and local Git executables are unavailable in the execution environment, so a local build and CLI push cannot be independently verified.
- Authenticated GitHub upload UI failed at commit with HTTP 400.
- Therefore Vercel cannot be redeployed from the correct local source.

## Required next action
A repository owner must either restore a working authenticated GitHub commit/upload path or provide a usable Git/Node runtime. Do not change `acbi.com.vn` DNS blindly: it currently serves an existing site.
