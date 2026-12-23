# DBK Insurance API Contract v1 (draft)

Base URL: `/api/v1`

## Catalog

- `GET /products?category=&q=&insurer=` — danh sách sản phẩm đã publish.
- `GET /products/:id` — chi tiết, quyền lợi, loại trừ, tài liệu nguồn.
- `GET /insurers` — doanh nghiệp bảo hiểm và trạng thái tích hợp.

## Quote

- `POST /quote-sessions` — tạo phiên báo giá; trả về session id.
- `POST /quote-sessions/:id/answers` — lưu câu trả lời.
- `POST /quote-sessions/:id/submit` — tính phí từ rate card đã phê duyệt.
- `GET /quotes/:id` — lấy quote version và thời hạn.

## Commerce

- `POST /orders` — tạo order từ quote, yêu cầu `Idempotency-Key`.
- `POST /payments/:orderId/checkout` — tạo checkout payment.
- `POST /payments/webhooks/:provider` — nhận callback, verify signature.
- `GET /policies` và `GET /policies/:id` — hợp đồng/chứng nhận của người dùng.

## Claims

- `POST /claims` — tạo hồ sơ bồi thường.
- `POST /claims/:id/documents` — upload signed URL.
- `GET /claims/:id/timeline` — trạng thái và lịch sử xử lý.

## AI Advisor

- `POST /advisor/conversations` — tạo hội thoại.
- `POST /advisor/conversations/:id/messages` — trả lời với `citations[]`, `confidence`, `handoffEligible`.
- `POST /advisor/conversations/:id/handoff` — chuyển chuyên viên.

## Admin/CMS

- `GET/POST/PATCH /admin/products`
- `GET/POST/PATCH /admin/banners`
- `GET/POST/PATCH /admin/pages`
- `GET /admin/orders`, `/admin/claims`, `/admin/reports`
- `GET /admin/audit-logs`

## Error envelope

```json
{
  "error": {
    "code": "QUOTE_RATE_NOT_AVAILABLE",
    "message": "No approved rate card is available for this product.",
    "requestId": "req_...",
    "details": {}
  }
}
```

## Acceptance constraints

- Không frontend nào tự tính phí bằng dữ liệu hard-code khi gọi production API.
- Mọi mutation quan trọng có request id, audit event và idempotency.
- Mọi sản phẩm/biểu phí có version, effectiveFrom/effectiveTo và approval status.
