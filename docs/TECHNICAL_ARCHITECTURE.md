# KIẾN TRÚC KỸ THUẬT – CẤT CÁNH THƯƠNG HIỆU 2027

> Tài liệu Phase 4 – Technical Architecture Specification

## 1. Tech Stack

| Lớp hệ thống | Công nghệ | Lý do lựa chọn |
|---|---|---|
| Frontend & SSR | Next.js (App Router) + React + TypeScript | Hỗ trợ Multi-page SEO, metadata động từng route, SSR/Server Actions, API Routes tích hợp |
| Styling | Tailwind CSS + CSS Variables | Đồng nhất design tokens, responsive nhanh từ 320px–1920px |
| Database | SQLite (Dev/Local) / PostgreSQL (Prod) | Chạy cục bộ ngay không phụ thuộc hạ tầng ngoài; chuyển đổi PostgreSQL chỉ qua `DATABASE_URL` |
| ORM | Prisma ORM | Type-safe schema, migration rõ ràng, seed dữ liệu có kiểm soát |
| Validation | Zod | Kiểm tra schema thống nhất giữa client và API server |
| Auth & Security | HTTP-only HMAC-SHA256 Signed Cookie + `crypto.scrypt` | Không lộ secret, không phụ thuộc dịch vụ ngoài, kiểm tra RBAC tại server |
| Icons | `lucide-react` | Bộ icon sắc nét, nhẹ, tối ưu tree-shaking |

## 2. Cấu trúc thư mục mã nguồn

```text
prisma/
├── schema.prisma          # Toàn bộ mô hình dữ liệu quan hệ
├── seed.ts                # Seed dữ liệu chuẩn từ 2 file DOCX + tài khoản admin khởi tạo
src/
├── app/
│   ├── (public)/          # Nhóm route công khai dùng chung PublicLayout (Header + Footer)
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── gioi-thieu/
│   │   ├── dao-tao/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   ├── quyen-loi/
│   │   ├── chuyen-gia/
│   │   ├── doanh-nghiep/
│   │   ├── san-pham/
│   │   ├── huong-sac-viet-nam/
│   │   ├── tin-tuc/
│   │   ├── doi-tac/
│   │   ├── dang-ky/
│   │   ├── lien-he/
│   │   ├── chinh-sach-bao-mat/
│   │   └── dieu-khoan-su-dung/
│   ├── admin/             # Nhóm route quản trị riêng biệt (Auth + RBAC)
│   │   ├── login/
│   │   └── (dashboard)/
│   │       ├── layout.tsx
│   │       ├── page.tsx (redirect /admin/dashboard)
│   │       ├── dashboard/
│   │       ├── courses/
│   │       ├── topics/
│   │       ├── benefits/
│   │       ├── experts/
│   │       ├── enterprises/
│   │       ├── products/
│   │       ├── news/
│   │       ├── partners/
│   │       ├── enrollments/
│   │       ├── contacts/
│   │       ├── media/
│   │       ├── users/
│   │       └── settings/
│   ├── api/               # REST API endpoints (Public & Protected Admin APIs)
│   ├── sitemap.ts         # Dynamic sitemap.xml (loại trừ /admin)
│   ├── robots.ts          # robots.txt (Disallow: /admin, /api/admin)
│   └── not-found.tsx      # Trang 404 thân thiện
├── components/
│   ├── common/            # Button, Input, Select, Badge, Modal, Accordion, Pagination, States...
│   ├── layout/            # Header, Footer, MobileNav, Breadcrumb
│   ├── cards/             # CourseCard, BenefitCard, ExpertCard, EnterpriseCard, ProductCard, NewsCard, PartnerCard
│   ├── sections/          # Các section dùng cho Trang chủ và các trang nội dung
│   ├── forms/             # EnrollmentForm, ContactForm, PartnerInquiryForm
│   └── admin/             # AdminShell, Sidebar, DataTable, Module editors
├── lib/
│   ├── prisma.ts          # Prisma client singleton
│   ├── auth.ts            # Session signing, password hashing, RBAC helpers
│   ├── validations.ts     # Zod schemas cho toàn bộ form & API
│   ├── analytics.ts       # Theo dõi sự kiện (không chứa PII)
│   └── constants.ts       # Danh mục địa phương, loại hình, trạng thái, cấu hình
```

## 3. Thiết kế Database Schema (`prisma/schema.prisma`)

Các thực thể cốt lõi:
- `Course`: `id, title, slug, quarter, quarterNumber, periodLabel, description, objectives, targetAudience, startDate, endDate, scheduleText, location, feeText, scheduleApproved, status, output, sortOrder, createdAt, updatedAt`
- `Topic`: `id, courseId, topicNumber, title, description, content, sortOrder`
- `CourseSession`: `id, courseId, topicId, sessionType (TRAINING|COACHING), sessionNumber, title, date, startTime, endTime, location, status`
- `Benefit`: `id, title, category, description, targetAudience, deliverables, conditions, implementationProcess, approvalStatus (PROPOSED|APPROVED), published, sortOrder`
- `Expert`: `id, fullName, slug, avatar, position, biography, expertise, experience, status (DRAFT|CONFIRMED), published, courseIds` (liên kết `CourseExpert`)
- `Enterprise`: `id, name, slug, businessType, industry, province, ward, description, story, resultsEvidence, logo, coverImage, publicationStatus, permissionStatus, courseId`
- `Product`: `id, name, slug, enterpriseId, category, province, ward, origin, description, specifications, images (JSON), salesUrl, salesChannelName, status`
- `News`: `id, title, slug, category, excerpt, content, thumbnail, author, seoTitle, seoDescription, publishedAt, status (DRAFT|PENDING_REVIEW|PUBLISHED)`
- `Partner`: `id, name, logo, description, website, cooperationType, status (PROPOSED|CONFIRMED), permissionStatus`
- `Enrollment`: `id, applicationCode, enterpriseName, businessType, industry, mainProduct, province, ward, contactName, position, phone, email, courseId, courseInterestLabel, supportNeeds (JSON), website, note, privacyConsent, marketingConsent, status, assignedToId, source, utmSource, utmMedium, utmCampaign, createdAt, updatedAt`
- `EnrollmentHistory`: `id, enrollmentId, actorId, actorName, action, previousStatus, newStatus, note, createdAt`
- `Contact`: `id, type (CONTACT|PARTNER_INQUIRY), fullName, organization, email, phone, subject, message, status, createdAt`
- `User`: `id, email, fullName, passwordHash, role, active, createdAt, updatedAt`
- `MediaAsset`: `id, fileName, url, mimeType, size, altText, uploadedById, createdAt`
- `AuditLog`: `id, userId, userEmail, action, entityType, entityId, detail, createdAt`
- `SiteSetting`: `id, key, value, label, updatedAt`

## 4. API & Bảo mật

### 4.1. Public APIs
- `POST /api/enrollments`: Validate Zod, kiểm tra honeypot (`website_confirm`), chống gửi lặp (cùng SĐT + khóa trong 10 phút), sinh mã `CCTH27-YYYYMMDD-XXXX`, lưu DB + tạo `EnrollmentHistory`, trả về mã hồ sơ (không trả PII nhạy cảm của người khác).
- `POST /api/contacts`: Validate Zod, honeypot, lưu liên hệ / đề xuất hợp tác vào `Contact`.
- `GET /api/courses`, `/api/products`, `/api/news`: Truy vấn công khai chỉ trả về bản ghi đã công bố (`published`).

### 4.2. Protected Admin APIs (`/api/admin/*`)
- Mọi request đều qua middleware kiểm tra session cookie hợp lệ + `User.active === true`.
- Kiểm tra phân quyền RBAC theo từng nhóm endpoint:
  - `SUPER_ADMIN`, `ADMIN`: Toàn quyền (bao gồm quản lý Users & Settings).
  - `ENROLLMENT`, `COORDINATOR`: Quản lý hồ sơ tuyển sinh, lịch sử liên hệ, xuất CSV tuyển sinh.
  - `EDITOR`, `MARKETING`: Quản lý tin tức, chuyên gia, doanh nghiệp, sản phẩm, đối tác, media.
  - `REVIEWER`: Xem báo cáo, duyệt nội dung, không xóa/sửa cấu hình hệ thống.
- Mọi thao tác tạo/sửa/xóa/đổi trạng thái ghi nhận vào `AuditLog`.
- Không lưu thông tin xác thực trong mã nguồn client; dùng biến môi trường `.env` (`AUTH_SECRET`, `DATABASE_URL`).

## 5. SEO, Hiệu năng & Khả năng tiếp cận
- Metadata động (`title`, `description`, `openGraph`, `alternates.canonical`) cho từng route công khai.
- `/admin/*` có `robots: { index: false, follow: false }`.
- `sitemap.ts` tự động liệt kê các trang tĩnh và các slug khóa học, chuyên gia, doanh nghiệp, sản phẩm, tin tức đã xuất bản.
- Toàn bộ trang tuân thủ Semantic HTML (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`), một `<h1>` duy nhất mỗi trang, keyboard focus ring rõ ràng, menu mobile đóng bằng nút Đóng và phím `Escape`.
