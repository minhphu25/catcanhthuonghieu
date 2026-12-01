# ĐẶC TẢ THIẾT KẾ UI/UX – CẤT CÁNH THƯƠNG HIỆU 2027

> Tài liệu Phase 3 – UI/UX Specification  
> Concept: **THƯƠNG HIỆU VIỆT – NĂNG LỰC PHÁT TRIỂN**

## 1. Định hướng thẩm mỹ & Concept

- **Phong cách:** Modern Corporate, Editorial Storytelling, Tin cậy, Tinh gọn, đậm bản sắc doanh nghiệp và sản phẩm Việt Nam.
- **Chất liệu hình ảnh:** Ưu tiên hình ảnh thực tế về lớp học đào tạo, buổi coaching, xưởng sản xuất, làng nghề và sản phẩm Việt đóng gói chỉn chu. Tuyệt đối **không** dùng ảnh máy bay, tên lửa sáo rỗng làm hình ảnh chủ đạo.
- **Kế thừa cấu trúc từ website tham khảo (`thanham.vn`):**
  - Header sticky cao rõ ràng, điều hướng mạch lạc, có dropdown và CTA nổi bật.
  - Nhịp điệu phân tách section rõ nét bằng nền trắng `#FFFFFF` và xanh nền rất nhạt `#F0F7FF`.
  - Lộ trình và quy trình dùng timeline trực quan (ngang trên desktop, dọc trên mobile).
  - Không sao chép bảng màu cam/teal hay các khối cuộc thi/bình chọn của website tham khảo.

## 2. Hệ thống Design Tokens

### 2.1. Bảng màu (Color Palette)
| Token | Mã màu | Mục đích sử dụng |
|---|---|---|
| `--color-primary` | `#1255A6` | Màu thương hiệu chủ đạo: nút chính, tiêu đề nhấn, active nav, badge chính |
| `--color-primary-hover` | `#0E4385` | Trạng thái hover/active nút chính |
| `--color-primary-accent` | `#60A5FA` | Chi tiết nhấn, đường kẻ, icon highlight |
| `--color-bg-light` | `#F0F7FF` | Nền phụ xen kẽ các section |
| `--color-white` | `#FFFFFF` | Nền nội dung chính, bề mặt card |
| `--color-text-dark` | `#222222` | Văn bản chính, tiêu đề |
| `--color-text-muted` | `#4B5563` | Văn bản mô tả phụ |
| `--color-light-blue` | `#DBEAFE` | Nền thẻ nhấn, badge trung tính, viền phụ |
| `--color-border` | `#E2E8F0` | Viền card, ô nhập liệu |
| `--color-success` | `#15803D` | Thông báo thành công, trạng thái đã duyệt |
| `--color-warning` | `#B45309` | Trạng thái chờ xác nhận / đề xuất |
| `--color-error` | `#B91C1C` | Lỗi validation form |

### 2.2. Typography
- **Font family:** `Be Vietnam Pro` (chính, hỗ trợ trọn vẹn dấu tiếng Việt), `Inter` (phụ trợ số liệu/UI).
- **Tỷ lệ kích thước:**
  - `H1`: Desktop `48px–56px` (line-height `1.15`, bold), Mobile `30px–36px`.
  - `H2`: Desktop `32px–40px` (line-height `1.22`, bold), Mobile `24px–28px`.
  - `H3`: `20px–24px` (semibold).
  - `Body`: Desktop `16px–18px` (line-height `1.6`), Mobile `16px`.

### 2.3. Grid, Spacing & Bo góc
- **Container max-width:** `1200px` (`px-4 sm:px-6 lg:px-8`).
- **Grid:** 12 cột trên Desktop (`lg:grid-cols-12`), 4 cột trên Mobile (`grid-cols-1 sm:grid-cols-2`).
- **Spacing:** Bội số `8px` (`8, 16, 24, 32, 48, 64, 80, 96px`). Khoảng cách dọc giữa section: `64px–88px`.
- **Border radius:** `8px–12px` cho card, input, button; `9999px` cho badge trạng thái.
- **Vùng chạm tối thiểu:** `44px × 44px` cho toàn bộ nút, link điều hướng mobile và control form.

## 3. Đặc tả Layout & Component dùng chung

### 3.1. Header (Public Layout)
- Sticky top (`sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200`).
- Trái: `Logo Cất Cánh Thương Hiệu.png` + nhãn chương trình `Cất Cánh Thương Hiệu 2027 • Nocal`.
- Giữa (Desktop `lg+`): 7 mục chính: `Trang chủ`, `Giới thiệu`, `Chương trình đào tạo` (có dropdown 4 khóa), `Quyền lợi`, `Chuyên gia`, `Sản phẩm Việt`, `Tin tức`.
- Phải: Nút CTA chính `Đăng ký tham gia` (`bg-[#1255A6] text-white min-h-[44px]`).
- Mobile (`< lg`): Logo + nút Hamburger (`44×44px`), mở drawer/panel có nút đóng, đóng khi nhấn `Escape`, có mục mở rộng (`Doanh nghiệp`, `Đối tác`, `Hương Sắc Việt Nam`, `Liên hệ`).

### 3.2. Footer (Public Layout)
- Nền xanh đậm `#0C3A73` / `#1255A6` hoặc nền tối thanh lịch với chữ trắng tương phản cao (đạt WCAG AA).
- 4 cột trên Desktop, xếp dọc 1 cột trên Mobile:
  - Cột 1: Logo + tên chương trình + mô tả ngắn Nocal.
  - Cột 2 (Khám phá): Giới thiệu, Chương trình đào tạo, Quyền lợi, Chuyên gia, Sản phẩm Việt.
  - Cột 3 (Thông tin): Tin tức, Doanh nghiệp, Đối tác, Hương Sắc Việt Nam, Liên hệ.
  - Cột 4 (Kết nối): Địa chỉ, Điện thoại, Email, Mạng xã hội, Website Nocal (lấy từ `SiteSetting`, hiển thị trạng thái chờ cập nhật nếu chưa có).
- Thanh đáy: Chính sách bảo mật, Điều khoản sử dụng, Bản quyền Nocal 2027.

### 3.3. Bộ Component chuẩn
`Container`, `SectionHeading`, `Breadcrumb`, `Button`, `Input`, `Select`, `Checkbox`, `Textarea`, `FormField`, `Alert`, `Modal`, `Accordion`, `Pagination`, `SearchInput`, `FilterPanel`, `CourseCard`, `BenefitCard`, `ExpertCard`, `EnterpriseCard`, `ProductCard`, `NewsCard`, `PartnerCard`, `StatusBadge`, `Timeline`, `Skeleton`, `EmptyState`, `ErrorState`, `LoadingState`.

## 4. Wireframe các trang trọng tâm

### 4.1. Trang chủ (`/`)
- **Desktop (1440px):**
  1. Hero 2 cột (55% nội dung trái: Nhãn `CHƯƠNG TRÌNH NĂM 2027`, H1 `CẤT CÁNH THƯƠNG HIỆU`, thông điệp Nocal, 2 CTA; 45% ảnh thực tế bên phải, không tự chạy carousel).
  2. Dải chỉ số `Kế hoạch chương trình năm 2027`: 4 cột ngang (`04 Khóa đào tạo`, `08 Chủ đề`, `16 Buổi đào tạo`, `16 Buổi coaching`).
  3. Giới thiệu chương trình: 2 cột (ảnh lớp học/sản phẩm + nội dung + CTA).
  4. Quyền lợi: Lưới 3×2 gồm 6 thẻ quyền lợi chính + CTA `Xem toàn bộ quyền lợi`.
  5. Lộ trình 4 khóa đào tạo: 4 cột hoặc 2×2 (ưu tiên khóa `Đang tuyển` lên đầu).
  6. Quy trình tham gia: Timeline 5 bước nằm ngang.
  7. Chuyên gia đồng hành: Lưới 3 cột (ẩn hoặc hiển thị khối giới thiệu trung tính khi chưa có hồ sơ xác nhận).
  8. Doanh nghiệp & Sản phẩm Việt: Lưới 3 cột + CTA `Khám phá sản phẩm Việt`.
  9. Hương Sắc Việt Nam: Khối 2 cột giới thiệu phối hợp, tôn trọng tính độc lập cuộc thi.
  10. Tin tức mới nhất: Lưới 3 cột (3–6 bài viết mới).
  11. Đối tác đồng hành: Lưới logo đã xác nhận (hoặc mời hợp tác khi chưa công bố).
  12. CTA cuối trang: Khối nổi bật xanh `#1255A6` với 2 nút `Đăng ký tham gia` & `Nhận tư vấn`.
- **Mobile (390px):** Tất cả khối xếp dọc 1 cột (chỉ số 2×2, timeline chuyển dọc 5 bước, lề ngang `16px–20px`, không overflow ngang).

### 4.2. Trang Đăng ký (`/dang-ky`)
- Bố cục 2 cột trên Desktop (8 cột Form chia nhóm rõ ràng + 4 cột Tóm tắt quy trình tiếp nhận & lưu ý không thu phí khi gửi tư vấn); 1 cột trên Mobile.
- Inline validation ngay dưới từng trường, giữ nguyên dữ liệu khi lỗi, loading spinner khi gửi, chống bấm đúp, màn hình thành công hiển thị **Mã hồ sơ** và đúng thông điệp quy chuẩn của Nocal.

### 4.3. Giao diện Admin (`/admin/*`)
- Sidebar điều hướng cố định bên trái (collapse trên mobile) + Topbar hiển thị tên người dùng, role và nút đăng xuất.
- Không dùng Header/Footer của Public Website.
- Bảng dữ liệu có thanh tìm kiếm, bộ lọc trạng thái, badge màu rõ nghĩa, modal hoặc trang chi tiết xử lý hồ sơ.
