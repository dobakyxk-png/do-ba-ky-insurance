# DBK Insurance — Kiến trúc nền tảng v1

## Phạm vi

Định hướng API-first cho marketplace bảo hiểm. Frontend không tự quyết định phí, quyền lợi hay cam kết bồi thường; mọi dữ liệu thương mại phải đến từ Catalog/Quote API đã cấu hình và phê duyệt.

## Bounded contexts

| Context | Trách nhiệm | Dữ liệu chính |
|---|---|---|
| Identity & Access | đăng nhập, OTP, session, RBAC, consent | users, roles, permissions, consents |
| Catalog | sản phẩm, insurer, quyền lợi, loại trừ, biểu phí, phiên bản | insurers, products, coverages, rate_cards, product_versions |
| Quote | thu thập nhu cầu, tính phí, lưu phiên báo giá | quote_sessions, quote_answers, quotes |
| Order & Policy | checkout, thanh toán, phát hành, lưu chứng nhận, tái tục | orders, payments, policies, certificates, renewals |
| Claims | tạo và theo dõi yêu cầu bồi thường | claims, claim_documents, claim_events |
| Partner Integration | adapter cho insurer/payment/SMS/email/Zalo/TPA/CRM | partner_connections, webhook_events, sync_logs |
| CMS & Admin | nội dung, banner, cấu hình, phê duyệt, báo cáo | pages, banners, approval_records, audit_logs |
| AI Advisor | RAG từ tài liệu phê duyệt, trích dẫn, handoff | knowledge_documents, document_chunks, conversations, handoffs |

## Service boundary đề xuất

- `web`: Next.js/React/TypeScript; SSR/SEO, route guards, accessible UI.
- `api`: NestJS; REST `/api/v1`; OpenAPI; idempotency key cho quote/order/payment.
- `worker`: queue Redis/BullMQ cho webhook, email/SMS, OCR claim, renewal reminders.
- `db`: PostgreSQL; row-level tenant/partner scoping và immutable audit events.
- `storage`: object storage mã hóa server-side; signed URL ngắn hạn.

## Security baseline

- TLS, HSTS, secure/httpOnly cookies, CSRF protection, rate limit, input validation.
- MFA cho admin, least privilege RBAC, audit log append-only.
- Tách PII khỏi analytics; mã hóa trường nhạy cảm; consent versioning.
- Backup hàng ngày, PITR, restore drill định kỳ; secrets trong secret manager.
- AI chỉ truy xuất tài liệu trạng thái `approved`; bắt buộc hiển thị nguồn và chặn tạo biểu phí ngoài Catalog API.

## Deployment

Vercel cho web; API/worker/container và PostgreSQL/Redis cần môi trường backend riêng. Environment variables không commit vào repository. CI chạy lint, typecheck, test, build, migration check.
