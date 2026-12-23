# DBK Insurance — Checklist nghiệm thu MVP

## Frontend marketplace

- [x] Trang chủ có hero, tìm kiếm, danh mục sản phẩm và CTA rõ ràng.
- [x] Product cards hiển thị đối tác, quyền lợi tóm tắt, phí tham khảo, rating.
- [x] Xem chi tiết sản phẩm, modal báo giá nhanh.
- [x] Chọn và mở luồng so sánh.
- [x] AI advisor UI có chat, nguyên tắc không tự tạo phí/quyền lợi.
- [x] Luồng hỗ trợ bồi thường, trợ giúp, đặt lịch chuyên gia.
- [x] Responsive mobile/desktop.
- [ ] Kết nối API thật, auth thật, thanh toán thật, CMS thật.

## Backend readiness

- [x] Bounded contexts và API contract draft.
- [x] Logical database model và invariant quan trọng.
- [x] Security baseline, audit, backup/restore yêu cầu.
- [ ] NestJS service, PostgreSQL migrations, Redis worker.
- [ ] OpenAPI generated spec và contract tests.
- [ ] Partner sandbox credentials và webhook verification.

## Legal/operations evidence cần bổ sung trước production

- [ ] Hồ sơ pháp lý kinh doanh bảo hiểm trực tuyến và phê duyệt nội dung.
- [ ] Product wording, biểu phí, danh sách loại trừ được insurer phê duyệt.
- [ ] DPA/consent wording, retention schedule và DPIA bảo vệ dữ liệu cá nhân.
- [ ] Payment, OTP, email/SMS/Zalo, CRM/TPA integration test records.
- [ ] Penetration test, backup restore drill, incident response runbook.
- [ ] UAT sign-off cho quote, payment, policy issuance, claim, renewal.
