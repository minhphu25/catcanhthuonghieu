# ĐẶC TẢ YÊU CẦU SẢN PHẨM (PRD) – CẤT CÁNH THƯƠNG HIỆU 2027

> Tài liệu Phase 2 – Product Requirements Document  
> Dự án: Website Cất Cánh Thương Hiệu 2027 – Nocal

## 1. Mục tiêu sản phẩm

1. **Thông tin chính thức:** Cung cấp hệ thống thông tin chuẩn xác, đa trang về chương trình Cất Cánh Thương Hiệu 2027 do Nocal tổ chức.
2. **Truyền thông & kết nối:** Truyền tải cấu trúc 04 khóa đào tạo, 08 chủ đề, quyền lợi doanh nghiệp, chuyên gia, danh mục doanh nghiệp & sản phẩm Việt theo xã/phường, tin tức và sự phối hợp với Hương Sắc Việt Nam.
3. **Chuyển đổi tuyển sinh:** Thu nhận hồ sơ đăng ký tham gia/tư vấn của doanh nghiệp, cấp mã hồ sơ tự động, lưu trữ và xử lý qua quy trình tuyển sinh chuyên nghiệp trên CMS.

## 2. Đối tượng người dùng (Personas)

1. **Chủ doanh nghiệp SME / HTX / Hộ kinh doanh / Chủ thể OCOP:** Tìm hiểu giá trị thực tế, lịch trình theo quý, quyền lợi truyền thông/phân phối và gửi đăng ký tư vấn.
2. **Nhân sự Marketing / Kinh doanh của doanh nghiệp:** Nghiên cứu nội dung 8 chủ đề, đầu ra thực hành và công nghệ số/AI.
3. **Chuyên gia, Đối tác, Đầu mối địa phương:** Xem phạm vi hợp tác, danh mục sản phẩm địa phương và gửi đề xuất phối hợp.
4. **Đội ngũ quản trị Nocal (Admin, Tuyển sinh, Biên tập, Điều phối):** Quản lý nội dung công khai (CMS) và xử lý hồ sơ đăng ký (CRM/Admission).

## 3. Hành trình người dùng chính (Conversion Flow)

```text
Trang chủ (/) 
  → Xem lộ trình đào tạo (/dao-tao) hoặc chi tiết khóa (/dao-tao/[slug])
  → Kiểm tra quyền lợi (/quyen-loi)
  → Điền biểu mẫu đăng ký (/dang-ky?course=...)
  → Nhận mã hồ sơ xác nhận tiếp nhận (KHÔNG tự động xác nhận trúng tuyển)
  → Nocal tiếp nhận trên CMS (/admin/enrollments) → Tư vấn → Khảo sát → Xác nhận tham gia
```

## 4. Sitemap & Danh sách trang

### 4.1. Website công khai (Public Layout dùng chung Header & Footer)
| URL | Tên trang | Chức năng chính |
|---|---|---|
| `/` | Trang chủ | Tổng quan 13 section: Hero, Chỉ số kế hoạch 2027, Giới thiệu, 6 Quyền lợi, 4 Khóa theo quý, Quy trình 5 bước, Chuyên gia (khi có dữ liệu xác nhận), Sản phẩm/Doanh nghiệp Việt, Hương Sắc Việt Nam, Tin tức, Đối tác (khi có dữ liệu xác nhận), CTA cuối |
| `/gioi-thieu` | Giới thiệu | Bối cảnh, khó khăn SME/OCOP, mục tiêu, 10 vai trò Nocal, mô hình đào tạo–coaching, đối tượng, quy mô 2027, quy trình |
| `/dao-tao` | Chương trình đào tạo | Tổng quan 4 khóa, bộ lọc theo quý & trạng thái tuyển sinh, tìm kiếm, 8 chủ đề, mô hình 4 đào tạo + 4 coaching/khóa, đầu ra, FAQ |
| `/dao-tao/[slug]` | Chi tiết khóa học | Breadcrumb, Hero khóa, mục tiêu, đối tượng, 2 chủ đề (accordion buổi đào tạo & coaching), đầu ra, chuyên gia, lịch học (chỉ hiện khi duyệt), quyền lợi, FAQ, CTA chuyển hướng thông minh theo trạng thái |
| `/quyen-loi` | Quyền lợi doanh nghiệp | 7 nhóm quyền lợi kèm đối tượng áp dụng, đầu ra dự kiến, điều kiện, quy trình triển khai và badge trạng thái phê duyệt |
| `/chuyen-gia` & `/chuyen-gia/[slug]` | Chuyên gia | Bộ lọc lĩnh vực, danh sách & trang hồ sơ chuyên gia đã xác nhận (Empty state trung tính nếu chưa công bố) |
| `/doanh-nghiep` & `/doanh-nghiep/[slug]` | Doanh nghiệp | Lọc ngành hàng, địa phương, khóa học, tìm kiếm, phân trang; chi tiết câu chuyện & minh chứng |
| `/san-pham` & `/san-pham/[slug]` | Sản phẩm Việt | Tìm kiếm, lọc tỉnh/thành, xã/phường, nhóm sản phẩm; trang chi tiết nguồn gốc, quy cách, kênh bán hợp lệ (Nocal Mall / Chợ số) |
| `/huong-sac-viet-nam` | Hương Sắc Việt Nam | Mục tiêu phối hợp, vai trò doanh nghiệp (cung cấp tư liệu), tính độc lập của thí sinh và chấm giải, quy trình kết nối |
| `/tin-tuc` & `/tin-tuc/[slug]` | Tin tức | 4 danh mục (Tin chương trình, Kiến thức thương hiệu, Câu chuyện thương hiệu, Sản phẩm địa phương), bài nổi bật, phân trang, chia sẻ |
| `/doi-tac` | Đối tác | Các nhóm hợp tác, danh sách đối tác được phép công bố, biểu mẫu đề xuất hợp tác |
| `/dang-ky` | Đăng ký tham gia | Biểu mẫu tuyển sinh chuẩn xác, validation từng trường, chống gửi lặp & spam, cấp mã hồ sơ |
| `/lien-he` | Liên hệ | Thông tin đầu mối Nocal (từ Settings), FAQ, biểu mẫu liên hệ |
| `/chinh-sach-bao-mat` | Chính sách bảo mật | Chính sách thu thập & xử lý dữ liệu cá nhân theo đăng ký |
| `/dieu-khoan-su-dung` | Điều khoản sử dụng | Quy định sử dụng thông tin và quyền sở hữu tư liệu chương trình |

### 4.2. Hệ thống quản trị (`/admin` – Layout riêng biệt, `noindex`)
- `/admin/login`: Đăng nhập quản trị viên.
- `/admin/dashboard`: Thống kê thực từ DB (tổng hồ sơ, theo trạng thái, theo khóa, số bài viết, sản phẩm, hoạt động gần đây).
- `/admin/courses` & `/admin/topics`: Quản lý khóa học, trạng thái tuyển sinh, lịch/địa điểm/học phí (khi duyệt), chủ đề & buổi đào tạo/coaching.
- `/admin/benefits`: CRUD quyền lợi theo 7 nhóm & trạng thái phê duyệt.
- `/admin/experts`: CRUD chuyên gia & gán khóa phụ trách.
- `/admin/enterprises`: CRUD doanh nghiệp, trạng thái xác minh & cho phép công bố.
- `/admin/products`: CRUD sản phẩm Việt, nhiều ảnh, địa phương, kênh bán.
- `/admin/news`: CRUD bài viết với quy trình `DRAFT` → `PENDING_REVIEW` → `PUBLISHED`.
- `/admin/partners`: CRUD đối tác, quyền sử dụng logo.
- `/admin/enrollments`: Danh sách, tìm kiếm, lọc, xem chi tiết, phân công nhân viên, đổi trạng thái 7 bước, lưu lịch sử liên hệ & ghi chú nội bộ, xuất CSV theo quyền.
- `/admin/contacts`: Quản lý liên hệ & đề xuất hợp tác.
- `/admin/media`: Quản lý tệp hình ảnh upload.
- `/admin/users`: Quản lý tài khoản & phân quyền 7 role (chỉ Super Admin / Admin).
- `/admin/settings`: Cấu hình thông tin Nocal, pháp nhân, hotline, email, URL Nocal Mall / Chợ số / Hương Sắc Việt Nam, thông tin lễ ra mắt chờ xác nhận.

## 5. Quy trình & Trạng thái dữ liệu

### 5.1. Trạng thái tuyển sinh hồ sơ (`EnrollmentStatus`)
`NEW` (Mới) → `CONSULTING` (Đang tư vấn) → `SURVEYED` (Đã khảo sát) → `PENDING_CONFIRMATION` (Chờ xác nhận) → `CONFIRMED` (Đã xác nhận) → `COMPLETED` (Hoàn thành) / `DECLINED` (Không tham gia).

### 5.2. Trạng thái khóa học (`CourseStatus`)
`UPCOMING` (Sắp mở) | `RECRUITING` (Đang tuyển) | `CLOSED` (Đã đóng) | `COMPLETED` (Đã hoàn thành).  
*Quy tắc UI:* Khóa đang tuyển hiển thị ưu tiên; khóa đã đóng đổi CTA thành *"Nhận thông báo khóa tiếp theo"*.

### 5.3. Quy trình nội dung tin tức (`PublishWorkflowStatus`)
`DRAFT` (Nháp) → `PENDING_REVIEW` (Chờ duyệt) → `PUBLISHED` (Đã xuất bản).

## 6. Danh sách yêu cầu chưa được xác nhận từ Nocal (Cần bổ sung qua CMS)
1. Logo chính thức của Nocal (hiện mới có `Logo Cất Cánh Thương Hiệu.png`).
2. Thông tin pháp nhân, địa chỉ văn phòng, số điện thoại hotline và email chính thức của chương trình.
3. Ngày khai giảng, lịch học chi tiết, địa điểm học và mức học phí từng khóa.
4. Định mức quyền lợi chính thức được Ban Lãnh đạo phê duyệt.
5. Hồ sơ và ảnh chân dung chuyên gia đã ký xác nhận.
6. Danh sách đối tác đã ký thỏa thuận cho phép công bố logo.
7. Danh sách doanh nghiệp & sản phẩm đã ký xác nhận cho phép công bố công khai.
8. URL chính thức của Nocal Mall, CONNECT/Chợ số và website cuộc thi Hương Sắc Việt Nam.
9. Nội dung pháp lý hoàn chỉnh cho Chính sách bảo mật dữ liệu cá nhân & Điều khoản sử dụng.
