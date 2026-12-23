# DBK Insurance Marketplace

MVP frontend cho sàn bảo hiểm trực tuyến DBK Insurance, xây dựng bằng React + TypeScript + Vite.

## Hiện có

- Landing page marketplace theo hướng Fintech/InsurTech.
- Tìm kiếm sản phẩm theo tên/danh mục.
- Danh sách 3 sản phẩm mẫu có thông tin quyền lợi và phí tham khảo.
- Luồng xem chi tiết sản phẩm, báo giá nhanh và CTA mua.
- Chọn sản phẩm để so sánh.
- Trợ lý AI giao diện chat với nguyên tắc chỉ tư vấn dựa trên tài liệu được phê duyệt.
- Luồng hỗ trợ bồi thường, trung tâm trợ giúp và đặt lịch chuyên gia.
- Responsive desktop/mobile, nền tảng tiếng Việt sẵn sàng mở rộng i18n.

## Chạy local

Yêu cầu Node.js 20+.

```bash
npm install
npm run dev
```

## Kiến trúc production đề xuất

Frontend hiện là lớp giao diện MVP. Để vận hành thật cần nối các adapter API độc lập:

- `Identity API`: đăng nhập, OTP, RBAC, consent.
- `Catalog API`: sản phẩm, doanh nghiệp bảo hiểm, biểu phí, quyền lợi.
- `Quote API`: thu thập nhu cầu và tính báo phí theo cấu hình đã phê duyệt.
- `Order/Policy API`: đơn hàng, thanh toán, phát hành chứng nhận, gia hạn.
- `Claims API`: hồ sơ bồi thường và trạng thái xử lý.
- `AI/RAG API`: tài liệu được phê duyệt, trích dẫn nguồn, handoff tới nhân viên.
- `CMS/Admin API`: banner, nội dung, sản phẩm, đối tác, hoa hồng, báo cáo, audit log.

Do môi trường không có Node/npm và chưa có backend/database/API credentials, chưa thể xác nhận build hoặc triển khai Vercel từ workspace này. Không coi dữ liệu mẫu và các handler UI là tích hợp production.
