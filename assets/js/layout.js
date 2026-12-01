(function () {
  function getCurrentFile() {
    const p = window.location.pathname.split("/").pop();
    return p && p.length > 0 ? p : "index.html";
  }

  function isActive(targets) {
    const cur = getCurrentFile();
    return targets.includes(cur);
  }

  function renderHeader() {
    const mount = document.getElementById("site-header");
    if (!mount) return;

    const cur = getCurrentFile();
    const activeCls = (targets) => (isActive(targets) ? "is-active" : "");

    mount.innerHTML = `
      <header class="site-header">
        <div class="container">
          <div class="header-inner">
            <a href="index.html" class="brand-group" aria-label="Nocal – Cất Cánh Thương Hiệu 2027 - Trang chủ">
              <img src="assets/images/logo-nocal.png" alt="Logo Nocal" class="brand-logo-nocal" />
              <img src="assets/images/logo-cat-canh-thuong-hieu.png" alt="Logo Cất Cánh Thương Hiệu" class="brand-logo-program" />
            </a>

            <nav aria-label="Điều hướng chính" class="desktop-nav">
              <div class="nav-item">
                <a href="index.html" class="nav-link ${activeCls(["index.html"])}">Trang chủ</a>
              </div>

              <div class="nav-item" data-dropdown="about">
                <a href="gioi-thieu.html" class="nav-link ${activeCls(["gioi-thieu.html", "huong-sac-viet-nam.html", "doi-tac.html", "lien-he.html"])}">Giới thiệu</a>
                <button type="button" class="dropdown-trigger" aria-label="Mở menu Giới thiệu" aria-expanded="false">▾</button>
                <div class="dropdown-panel">
                  <div class="dropdown-box">
                    <a href="gioi-thieu.html" class="dropdown-link ${cur === "gioi-thieu.html" ? "is-active" : ""}">Giới thiệu chương trình 2027</a>
                    <a href="huong-sac-viet-nam.html" class="dropdown-link ${cur === "huong-sac-viet-nam.html" ? "is-active" : ""}">Phối hợp Hương Sắc Việt Nam</a>
                    <a href="doi-tac.html" class="dropdown-link ${cur === "doi-tac.html" ? "is-active" : ""}">Đối tác & Hợp tác</a>
                    <a href="lien-he.html" class="dropdown-link ${cur === "lien-he.html" ? "is-active" : ""}">Liên hệ Ban Điều phối</a>
                  </div>
                </div>
              </div>

              <div class="nav-item" data-dropdown="courses">
                <a href="dao-tao.html" class="nav-link ${activeCls(["dao-tao.html", "khoa-hoc.html"])}">Đào tạo</a>
                <button type="button" class="dropdown-trigger" aria-label="Mở menu khóa đào tạo" aria-expanded="false">▾</button>
                <div class="dropdown-panel">
                  <div class="dropdown-box">
                    <a href="dao-tao.html" class="dropdown-link ${cur === "dao-tao.html" ? "is-active" : ""}">Tổng quan 04 khóa đào tạo</a>
                    <a href="khoa-hoc.html?slug=nen-tang-thuong-hieu" class="dropdown-link">Quý I: Nền tảng thương hiệu</a>
                    <a href="khoa-hoc.html?slug=gia-tri-san-pham" class="dropdown-link">Quý II: Giá trị sản phẩm</a>
                    <a href="khoa-hoc.html?slug=kinh-doanh-so" class="dropdown-link">Quý III: Kinh doanh số</a>
                    <a href="khoa-hoc.html?slug=mo-rong-thi-truong" class="dropdown-link">Quý IV: Mở rộng thị trường</a>
                  </div>
                </div>
              </div>

              <div class="nav-item">
                <a href="quyen-loi.html" class="nav-link ${activeCls(["quyen-loi.html"])}">Quyền lợi</a>
              </div>

              <div class="nav-item">
                <a href="chuyen-gia.html" class="nav-link ${activeCls(["chuyen-gia.html", "chuyen-gia-chi-tiet.html"])}">Chuyên gia</a>
              </div>

              <div class="nav-item" data-dropdown="products">
                <a href="san-pham.html" class="nav-link ${activeCls(["san-pham.html", "san-pham-chi-tiet.html", "doanh-nghiep.html", "doanh-nghiep-chi-tiet.html"])}">Sản phẩm Việt</a>
                <button type="button" class="dropdown-trigger" aria-label="Mở menu Sản phẩm và Doanh nghiệp" aria-expanded="false">▾</button>
                <div class="dropdown-panel">
                  <div class="dropdown-box">
                    <a href="san-pham.html" class="dropdown-link ${cur === "san-pham.html" ? "is-active" : ""}">Danh mục Sản phẩm Việt</a>
                    <a href="doanh-nghiep.html" class="dropdown-link ${cur === "doanh-nghiep.html" ? "is-active" : ""}">Hồ sơ Doanh nghiệp Việt</a>
                  </div>
                </div>
              </div>

              <div class="nav-item">
                <a href="tin-tuc.html" class="nav-link ${activeCls(["tin-tuc.html", "tin-tuc-chi-tiet.html"])}">Tin tức</a>
              </div>
            </nav>

            <div class="header-actions">
              <a href="dang-ky.html" class="btn btn-primary header-cta-desktop header-cta-pill">Đăng ký tham gia</a>
              <button type="button" id="mobile-menu-toggle" class="hamburger-btn" aria-expanded="false" aria-controls="mobile-drawer" aria-label="Mở menu">
                ☰
              </button>
            </div>
          </div>
        </div>

        <div id="mobile-drawer" class="mobile-drawer">
          <div class="container">
            <a href="index.html" class="mobile-nav-link ${activeCls(["index.html"])}">Trang chủ</a>

            <div>
              <div style="display:flex;align-items:center;justify-content:space-between;">
                <a href="gioi-thieu.html" class="mobile-nav-link ${activeCls(["gioi-thieu.html"])}" style="flex:1;">Giới thiệu</a>
                <button type="button" class="hamburger-btn" data-mobile-sub="sub-about" aria-expanded="false" aria-label="Mở mục con Giới thiệu" style="border:none;">▾</button>
              </div>
              <div id="sub-about" class="mobile-sublist">
                <a href="gioi-thieu.html" class="mobile-nav-link text-sm">Giới thiệu chương trình 2027</a>
                <a href="huong-sac-viet-nam.html" class="mobile-nav-link text-sm">Hương Sắc Việt Nam</a>
                <a href="doi-tac.html" class="mobile-nav-link text-sm">Đối tác</a>
                <a href="lien-he.html" class="mobile-nav-link text-sm">Liên hệ</a>
              </div>
            </div>

            <div>
              <div style="display:flex;align-items:center;justify-content:space-between;">
                <a href="dao-tao.html" class="mobile-nav-link ${activeCls(["dao-tao.html", "khoa-hoc.html"])}" style="flex:1;">Đào tạo</a>
                <button type="button" class="hamburger-btn" data-mobile-sub="sub-courses" aria-expanded="false" aria-label="Mở danh sách 4 khóa" style="border:none;">▾</button>
              </div>
              <div id="sub-courses" class="mobile-sublist">
                <a href="dao-tao.html" class="mobile-nav-link text-sm">Tổng quan 04 khóa</a>
                <a href="khoa-hoc.html?slug=nen-tang-thuong-hieu" class="mobile-nav-link text-sm">Quý I: Nền tảng thương hiệu</a>
                <a href="khoa-hoc.html?slug=gia-tri-san-pham" class="mobile-nav-link text-sm">Quý II: Giá trị sản phẩm</a>
                <a href="khoa-hoc.html?slug=kinh-doanh-so" class="mobile-nav-link text-sm">Quý III: Kinh doanh số</a>
                <a href="khoa-hoc.html?slug=mo-rong-thi-truong" class="mobile-nav-link text-sm">Quý IV: Mở rộng thị trường</a>
              </div>
            </div>

            <a href="quyen-loi.html" class="mobile-nav-link ${activeCls(["quyen-loi.html"])}">Quyền lợi</a>
            <a href="chuyen-gia.html" class="mobile-nav-link ${activeCls(["chuyen-gia.html"])}">Chuyên gia</a>

            <div>
              <div style="display:flex;align-items:center;justify-content:space-between;">
                <a href="san-pham.html" class="mobile-nav-link ${activeCls(["san-pham.html", "doanh-nghiep.html"])}" style="flex:1;">Sản phẩm Việt</a>
                <button type="button" class="hamburger-btn" data-mobile-sub="sub-products" aria-expanded="false" aria-label="Mở mục con Sản phẩm Việt" style="border:none;">▾</button>
              </div>
              <div id="sub-products" class="mobile-sublist">
                <a href="san-pham.html" class="mobile-nav-link text-sm">Danh mục Sản phẩm Việt</a>
                <a href="doanh-nghiep.html" class="mobile-nav-link text-sm">Hồ sơ Doanh nghiệp Việt</a>
              </div>
            </div>

            <a href="tin-tuc.html" class="mobile-nav-link ${activeCls(["tin-tuc.html"])}">Tin tức</a>

            <div style="margin-top:12px;">
              <a href="dang-ky.html" class="btn btn-primary btn-lg" style="width:100%;">ĐĂNG KÝ THAM GIA</a>
            </div>
          </div>
        </div>
      </header>
    `;

    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const drawer = document.getElementById("mobile-drawer");

    function closeAll() {
      if (drawer) drawer.classList.remove("is-open");
      if (toggleBtn) {
        toggleBtn.setAttribute("aria-expanded", "false");
        toggleBtn.textContent = "☰";
        toggleBtn.setAttribute("aria-label", "Mở menu");
      }
      document.querySelectorAll(".nav-item.is-open").forEach((el) => {
        el.classList.remove("is-open");
        const btn = el.querySelector(".dropdown-trigger");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
    }

    if (toggleBtn && drawer) {
      toggleBtn.addEventListener("click", function () {
        const isOpen = drawer.classList.toggle("is-open");
        toggleBtn.setAttribute("aria-expanded", String(isOpen));
        toggleBtn.textContent = isOpen ? "✕" : "☰";
        toggleBtn.setAttribute("aria-label", isOpen ? "Đóng menu" : "Mở menu");
      });
    }

    document.querySelectorAll("[data-mobile-sub]").forEach((btn) => {
      btn.addEventListener("click", function () {
        const target = document.getElementById(btn.getAttribute("data-mobile-sub"));
        if (target) {
          const open = target.classList.toggle("is-open");
          btn.setAttribute("aria-expanded", String(open));
        }
      });
    });

    document.querySelectorAll(".dropdown-trigger").forEach((btn) => {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        const item = btn.closest(".nav-item");
        const willOpen = !item.classList.contains("is-open");
        document.querySelectorAll(".nav-item.is-open").forEach((other) => {
          other.classList.remove("is-open");
          const b = other.querySelector(".dropdown-trigger");
          if (b) b.setAttribute("aria-expanded", "false");
        });
        if (willOpen) {
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });

    document.addEventListener("click", function (e) {
      if (!e.target.closest(".nav-item")) {
        document.querySelectorAll(".nav-item.is-open").forEach((el) => {
          el.classList.remove("is-open");
        });
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeAll();
    });

    const headerEl = mount.querySelector(".site-header");
    if (headerEl) {
      const syncScroll = () => {
        headerEl.classList.toggle("is-scrolled", window.scrollY > 12);
      };
      window.addEventListener("scroll", syncScroll, { passive: true });
      syncScroll();
    }
  }

  async function renderFooter() {
    const mount = document.getElementById("site-footer");
    if (!mount) return;

    const settings = (await window.CCTH.loadJson("settings")) || {};
    const esc = window.CCTH.escapeHtml;

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div style="display:inline-flex;align-items:center;gap:12px;margin-bottom:16px;">
                <img src="assets/images/logo-nocal.png" alt="Logo Nocal" style="height:40px;width:40px;border-radius:8px;object-fit:cover;box-shadow:0 1px 4px rgba(18,85,166,0.12);" />
                <img src="assets/images/logo-cat-canh-thuong-hieu.png" alt="Logo Cất Cánh Thương Hiệu" style="height:38px;width:auto;object-fit:contain;" />
              </div>
              <p style="color:#222222;font-weight:800;margin-bottom:4px;">CẤT CÁNH THƯƠNG HIỆU 2027</p>
              <p style="color:#1255a6;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:12px;">
                Nền tảng ${esc(settings.organization_name || "Nocal")}
              </p>
              <p class="text-sm" style="line-height:1.65;color:#4b5563;">
                Chương trình đào tạo, coaching và đồng hành cùng doanh nghiệp, HTX, hộ kinh doanh, cơ sở sản xuất và chủ thể OCOP xây dựng thương hiệu Việt và mở rộng thị trường bền vững.
              </p>
              <p class="text-xs" style="color:#4b5563;margin-top:8px;">
                Pháp nhân: ${esc(settings.legal_entity || "Nocal")}
              </p>
            </div>

            <div>
              <h3 class="footer-title">Khám phá</h3>
              <ul class="footer-list">
                <li><a href="gioi-thieu.html">Giới thiệu</a></li>
                <li><a href="dao-tao.html">Đào tạo</a></li>
                <li><a href="quyen-loi.html">Quyền lợi</a></li>
                <li><a href="chuyen-gia.html">Chuyên gia</a></li>
                <li><a href="san-pham.html">Sản phẩm Việt</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-title">Thông tin</h3>
              <ul class="footer-list">
                <li><a href="tin-tuc.html">Tin tức</a></li>
                <li><a href="doanh-nghiep.html">Doanh nghiệp</a></li>
                <li><a href="doi-tac.html">Đối tác</a></li>
                <li><a href="huong-sac-viet-nam.html">Hương Sắc Việt Nam</a></li>
                <li><a href="dang-ky.html">Đăng ký tham gia</a></li>
                <li><a href="lien-he.html">Liên hệ</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-title">Kết nối Nocal</h3>
              <ul class="footer-list">
                <li>📍 ${esc(settings.contact_address || "")}</li>
                <li>📞 ${esc(settings.contact_phone || "")}</li>
                <li>✉️ ${esc(settings.contact_email || "")}</li>
                ${
                  settings.nocal_website_url
                    ? `<li>🌐 <a href="${esc(settings.nocal_website_url)}" target="_blank" rel="noopener noreferrer">Website Nocal ↗</a></li>`
                    : ""
                }
                ${
                  settings.nocal_mall_url
                    ? `<li>🛒 <a href="${esc(settings.nocal_mall_url)}" target="_blank" rel="noopener noreferrer">Nocal Mall ↗</a></li>`
                    : ""
                }
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <p>© 2027 Nocal – Chương trình Cất Cánh Thương Hiệu 2027. Bảo lưu mọi quyền.</p>
            <div style="display:flex;gap:20px;flex-wrap:wrap;">
              <a href="chinh-sach-bao-mat.html">Chính sách bảo mật</a>
              <a href="dieu-khoan-su-dung.html">Điều khoản sử dụng</a>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  function initAccordions(root = document) {
    root.querySelectorAll(".accordion-btn").forEach((btn) => {
      if (btn.dataset.bound === "1") return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", function () {
        const item = btn.closest(".accordion-item");
        if (!item) return;
        const open = item.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(open));
      });
    });
  }

  window.CCTH_UI = { initAccordions };

  document.addEventListener("DOMContentLoaded", function () {
    renderHeader();
    renderFooter();
    initAccordions();
  });
})();
