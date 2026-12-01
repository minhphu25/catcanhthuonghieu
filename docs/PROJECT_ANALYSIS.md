# PHÂN TÍCH DỰ ÁN – CẤT CÁNH THƯƠNG HIỆU 2027 (NOCAL)

> Tài liệu Phase 1 – Audit & Phân tích hiện trạng  
> Ngày lập: 01/12/2026

## 1. Tổng quan dự án

**Cất Cánh Thương Hiệu 2027** là chương trình đào tạo, coaching và đồng hành phát triển thương hiệu – sản phẩm – thị trường do **Nocal** triển khai xuyên suốt năm 2027 (giai đoạn chuẩn bị 11–12/2026), hướng tới doanh nghiệp nhỏ và vừa, hợp tác xã, hộ kinh doanh, cơ sở sản xuất và chủ thể OCOP trên toàn quốc.

Website đóng vai trò kênh thông tin và chuyển đổi chính thức của chương trình với 3 mục tiêu song song:
1. Giới thiệu chuyên nghiệp chương trình Cất Cánh Thương Hiệu 2027.
2. Truyền tải đầy đủ thông tin về 04 khóa đào tạo, 08 chủ đề, quyền lợi doanh nghiệp, chuyên gia, doanh nghiệp tiêu biểu, sản phẩm Việt Nam theo địa phương và sự phối hợp với Hương Sắc Việt Nam.
3. Chuyển đổi người quan tâm thành hồ sơ đăng ký hợp lệ để Nocal tiếp nhận, khảo sát, tư vấn và quản lý quy trình tuyển sinh.

## 2. Kết quả kiểm tra Repository & Môi trường hiện tại

### 2.1. Hiện trạng thư mục làm việc (`d:\Dự án cty\catcanhthuonghieu`)
- Chưa khởi tạo repository Git (`.git` chưa tồn tại).
- Chưa có source code ứng dụng (`package.json`, `tsconfig.json`, `src/` chưa tồn tại).
- Các tài sản hiện có trong thư mục gốc:
  - `Brief Website.docx`: Tài liệu yêu cầu thiết kế & phát triển website.
  - `CẤT CÁNH THƯƠNG HIỆU.docx`: Tài liệu kế hoạch triển khai chi tiết chương trình 2027.
  - `Logo Cất Cánh Thương Hiệu.png`: Logo chương trình Cất Cánh Thương Hiệu (được người dùng cung cấp trong workspace).

### 2.2. Công cụ và môi trường chạy sẵn có
- Hệ điều hành: Windows.
- Node.js: `v24.16.0` | npm: `11.13.0` | npx sẵn có.
- Python: `3.10.1`.
- Cơ sở dữ liệu cục bộ: Không có PostgreSQL service đang chạy trên máy; môi trường phù hợp nhất để chạy ngay không cần cài đặt ngoài là **SQLite thông qua Prisma ORM** (có cấu trúc schema tương thích chuyển đổi sang PostgreSQL khi deploy production).

## 3. Phân tích & đối chiếu hai tài liệu đầu vào

### 3.1. Nội dung thống nhất giữa hai tài liệu
- **Tên chương trình:** CẤT CÁNH THƯƠNG HIỆU 2027 – Nền tảng Nocal.
- **Đối tượng mục tiêu:** Doanh nghiệp, hợp tác xã (HTX), hộ kinh doanh, cơ sở sản xuất, chủ thể OCOP.
- **Quy mô kế hoạch năm 2027:** 04 khóa đào tạo độc lập theo 4 quý, 08 chủ đề (2 chủ đề/khóa), 16 buổi đào tạo (4 buổi/khóa), 16 buổi coaching (4 buổi/khóa), dự kiến 15–25 doanh nghiệp/khóa (60–100 lượt/năm).
- **Nội dung 4 khóa học:**
  - Khóa I (01–03/2027): Nền tảng thương hiệu (Chủ đề 1 & 2).
  - Khóa II (04–06/2027): Giá trị sản phẩm (Chủ đề 3 & 4).
  - Khóa III (07–09/2027): Kinh doanh số (Chủ đề 5 & 6).
  - Khóa IV (10–12/2027): Mở rộng thị trường (Chủ đề 7 & 8).
- **Liên kết Hương Sắc Việt Nam:** Hai chương trình phối hợp quảng bá sản phẩm, văn hóa và giá trị Việt. Doanh nghiệp cung cấp tư liệu/địa điểm/câu chuyện; thí sinh sáng tạo độc lập; **không** gộp quy trình tuyển sinh với dự thi và **không** ưu tiên chấm giải.

### 3.2. Điểm khác nhau / Cần xác nhận giữa hai tài liệu
| Hạng mục | Trong `CẤT CÁNH THƯƠNG HIỆU.docx` | Trong `Brief Website.docx` & Quyết định kiến trúc | Xử lý áp dụng |
|---|---|---|---|
| Mô hình trang web | Mô tả "Bố cục landing page" trong mục VI | Yêu cầu Multi-page Website, Phương án A: Trang chủ tổng quan + các trang con chi tiết | **Áp dụng Phương án A (Multi-page)** theo quyết định đã thống nhất |
| Tên gọi học phí / ngày khai giảng | Để trống `……… đồng`, `ngày: ………` | Chỉ hiển thị ngày học, địa điểm, học phí khi đã duyệt | Ẩn hoặc ghi trạng thái *"Đang cập nhật theo thông báo chính thức"* |
| Địa điểm lễ ra mắt | Dự kiến hội trường tầng 10, Bộ KH&CN (chờ xác nhận) | Không tự xác nhận thông tin chưa duyệt | Đánh dấu *"Dự kiến / Chờ xác nhận"*, cấu hình qua CMS Settings |
| Định mức quyền lợi | Đưa ra định mức đề xuất (01 bản thảo PR, 01 bài doanh nghiệp...) kèm ghi chú cần phê duyệt | Không công bố định mức số lượng/ngân sách nếu chưa duyệt | Hiển thị nhóm & phạm vi quyền lợi kèm trạng thái xác nhận (`Đề xuất` / `Đã duyệt`) |
| Đối tác trong kế hoạch | Liệt kê đầu mối cần xác nhận (Hiệp hội QCVN, Tiếp thị Gia đình...) | Chỉ hiển thị đối tác đã xác nhận và được phép dùng logo | Không hiển thị làm đối tác chính thức; quản lý qua CMS Partner |

## 4. Phân tích website tham khảo (`https://thanham.vn/`)

- **Điểm cần học hỏi:** Header cố định rõ ràng, menu điều hướng phân cấp kết hợp dropdown và CTA nổi bật bên phải; Hero phân tầng thông điệp mạnh mẽ; chia section có nhịp điệu màu nền xen kẽ (trắng / xanh nhạt / nhấn); có timeline hành trình rõ ràng; phân cấp Typography tiêu đề lớn và nội dung thoáng.
- **Điểm tuyệt đối không sao chép:** Không sao chép chủ đề âm nhạc/màu cam-teal của Thanh Âm Việt Nam; không sao chép cơ chế thi, bình chọn hay chấm điểm; không sử dụng tài nguyên hình ảnh/nội dung của thanham.vn.

## 5. Kiến trúc đề xuất & Kế hoạch tái sử dụng

Vì repository khởi tạo mới hoàn toàn, kiến trúc được thiết kế theo chuẩn hiện đại, bảo trì dài hạn:
- **Framework:** Next.js 15/16 (App Router) + TypeScript.
- **Styling:** Tailwind CSS v4 + CSS Design Tokens (`#1255A6`, `#60A5FA`, `#F0F7FF`, `#FFFFFF`, `#222222`, `#DBEAFE`) + Google Fonts `Be Vietnam Pro` & `Inter`.
- **Database & ORM:** Prisma ORM + SQLite (`dev.db`) cho môi trường local chạy ngay, cấu trúc chuẩn quan hệ dễ chuyển PostgreSQL.
- **Authentication & RBAC:** Session cookie ký HMAC-SHA256 (HTTP-only, Secure) + bcrypt/scrypt password hashing + kiểm tra phân quyền phía server theo vai trò (`SUPER_ADMIN`, `ADMIN`, `EDITOR`, `MARKETING`, `ENROLLMENT`, `COORDINATOR`, `REVIEWER`).
- **Media Upload:** Lưu trữ cục bộ an toàn tại `public/uploads/` kèm bảng `MediaAsset` trong CMS (có kiểm tra định dạng ảnh và kích thước).

## 6. Rủi ro & Biện pháp kiểm soát

| Rủi ro | Ảnh hưởng | Biện pháp kiểm soát |
|---|---|---|
| Thiếu dữ liệu thật (chuyên gia, đối tác, doanh nghiệp, pháp nhân Nocal) | Trang con có thể bị trống hoặc có nguy cơ bịa dữ liệu | Xây dựng Empty State chuẩn UX + cấu hình động từ CMS & `SiteSetting`; tuyệt đối không tạo dữ liệu giả |
| Nhầm lẫn giữa chỉ tiêu kế hoạch 2027 và kết quả đã đạt | Sai lệch truyền thông chương trình | Gắn nhãn rõ *"Kế hoạch chương trình năm 2027"* trên toàn bộ số liệu định hướng |
| Spam hoặc gửi trùng form đăng ký | Rác dữ liệu tuyển sinh | Áp dụng honeypot, rate-limit theo IP/phone, kiểm tra trùng hồ sơ trong cửa sổ thời gian và validation phía server |
| Lộ dữ liệu cá nhân (SĐT, email doanh nghiệp) | Rủi ro bảo mật & quyền riêng tư | Không trả dữ liệu Enrollment/Contact ra API công khai; kiểm tra session + RBAC trên mọi route `/api/admin/*` |
