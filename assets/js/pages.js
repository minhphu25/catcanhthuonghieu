(function () {
  const { loadJson, escapeHtml, getParam, formatDateVi, COURSE_STATUS_LABELS } = window.CCTH;

  function sortCourses(courses) {
    return [...courses].sort((a, b) => {
      if (a.status === "RECRUITING" && b.status !== "RECRUITING") return -1;
      if (a.status !== "RECRUITING" && b.status === "RECRUITING") return 1;
      return (a.sortOrder || 0) - (b.sortOrder || 0);
    });
  }

  function courseCardHtml(c) {
    const st = COURSE_STATUS_LABELS[c.status] || { label: c.status, cls: "badge-blue" };
    const topicsHtml = (c.topics || [])
      .map(
        (t) =>
          `<li style="display:flex;align-items:flex-start;gap:8px;">
            <span style="display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:9999px;background:#1255a6;color:#fff;font-size:11px;font-weight:700;flex-shrink:0;margin-top:2px;">${t.topicNumber}</span>
            <span>${escapeHtml(t.title)}</span>
          </li>`
      )
      .join("");

    return `
      <article class="card card-hover card-pad">
        <div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px;">
            <span style="font-size:12px;font-weight:700;text-transform:uppercase;color:#1255a6;">📅 ${escapeHtml(c.quarter)} • ${escapeHtml(c.periodLabel)}</span>
            <span class="badge ${st.cls}">${escapeHtml(st.label)}</span>
          </div>
          <h3 class="h3-card">${escapeHtml(c.title)}</h3>
          <p class="text-sm text-muted" style="margin-bottom:14px;">${escapeHtml(c.description)}</p>
          <div style="background:#f0f7ff;border-radius:8px;padding:14px;margin-bottom:14px;">
            <p style="font-size:12px;font-weight:700;text-transform:uppercase;color:#1255a6;margin-bottom:8px;">02 Chủ đề trọng tâm</p>
            <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:6px;font-size:14px;">${topicsHtml}</ul>
          </div>
          <p class="text-sm text-muted"><strong>Đầu ra:</strong> ${escapeHtml(c.output)}</p>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:20px;padding-top:16px;border-top:1px solid #f1f5f9;">
          <a href="khoa-hoc.html?slug=${encodeURIComponent(c.slug)}" class="btn btn-outline" style="flex:1;">Xem chi tiết →</a>
          ${c.status === "RECRUITING" ? `<a href="dang-ky.html?course=${encodeURIComponent(c.slug)}" class="btn btn-primary">Đăng ký</a>` : ""}
        </div>
      </article>
    `;
  }

  function productCardHtml(p) {
    const img = Array.isArray(p.images) && p.images[0] ? p.images[0] : "assets/images/craft-products-vietnam.jpg";
    return `
      <article class="card card-hover">
        <div style="background:#f0f7ff;overflow:hidden;">
          <img src="${escapeHtml(img)}" alt="${escapeHtml(p.name)}" class="img-4-3" loading="lazy" />
        </div>
        <div class="card-pad" style="flex:1;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <span class="badge badge-blue" style="margin-bottom:8px;">${escapeHtml(p.category)}</span>
            <h3 class="h3-card">${escapeHtml(p.name)}</h3>
            <p class="text-sm text-muted" style="font-weight:500;">Chủ thể: ${escapeHtml(p.ownerName)}</p>
            <p class="text-xs text-muted" style="margin-top:6px;">📍 ${escapeHtml(p.ward)}, ${escapeHtml(p.province)}</p>
          </div>
          <div style="margin-top:16px;padding-top:12px;border-top:1px solid #f1f5f9;">
            <a href="san-pham-chi-tiet.html?slug=${encodeURIComponent(p.slug)}" style="font-size:14px;font-weight:600;color:#1255a6;">Xem chi tiết sản phẩm →</a>
          </div>
        </div>
      </article>
    `;
  }

  function expertCardHtml(ex, courses) {
    const img = ex.avatar || "assets/images/expert-consultant.jpg";
    const cNames = (ex.courseSlugs || []).map((slug) => {
      const found = courses.find((c) => c.slug === slug);
      return found ? found.title : slug;
    });
    return `
      <article class="expert-portrait-card">
        <div>
          <div class="expert-avatar-ring">
            <img src="${escapeHtml(img)}" alt="${escapeHtml(ex.fullName)}" loading="lazy" />
          </div>
          <span class="badge badge-blue" style="margin-bottom:10px;">${escapeHtml(ex.expertise)}</span>
          <h3 class="h3-card" style="margin-bottom:4px;">${escapeHtml(ex.fullName)}</h3>
          <p class="text-sm text-muted" style="margin-bottom:10px;">${escapeHtml(ex.position)}</p>
          ${cNames.length ? `<p class="text-xs text-muted"><strong>Phụ trách:</strong> ${escapeHtml(cNames.join(", "))}</p>` : ""}
        </div>
        <div style="margin-top:18px;padding-top:14px;border-top:1px solid #f1f5f9;">
          <a href="chuyen-gia-chi-tiet.html?slug=${encodeURIComponent(ex.slug)}" style="font-size:14px;font-weight:700;color:#1255a6;">Xem hồ sơ chuyên gia →</a>
        </div>
      </article>
    `;
  }

  function newsCardHtml(n) {
    const img = n.thumbnail || "assets/images/about-training-coaching.jpg";
    return `
      <article class="card card-hover">
        <div style="background:#f0f7ff;overflow:hidden;">
          <img src="${escapeHtml(img)}" alt="${escapeHtml(n.title)}" style="width:100%;aspect-ratio:16/9;object-fit:cover;" loading="lazy" />
        </div>
        <div class="card-pad" style="flex:1;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
              <span class="badge badge-blue">${escapeHtml(n.category)}</span>
              <span class="text-xs text-muted">📅 ${escapeHtml(formatDateVi(n.publishedAt))}</span>
            </div>
            <h3 class="h3-card"><a href="tin-tuc-chi-tiet.html?slug=${encodeURIComponent(n.slug)}">${escapeHtml(n.title)}</a></h3>
            <p class="text-sm text-muted">${escapeHtml(n.excerpt)}</p>
          </div>
          <div style="margin-top:16px;padding-top:12px;border-top:1px solid #f1f5f9;">
            <a href="tin-tuc-chi-tiet.html?slug=${encodeURIComponent(n.slug)}" style="font-size:14px;font-weight:600;color:#1255a6;">Đọc bài viết →</a>
          </div>
        </div>
      </article>
    `;
  }

  function partnerCardHtml(p) {
    return `
      <article class="card card-pad">
        <div>
          <div style="height:80px;border-radius:8px;background:#f0f7ff;display:flex;align-items:center;justify-content:center;padding:12px;margin-bottom:14px;">
            ${p.logo ? `<img src="${escapeHtml(p.logo)}" alt="${escapeHtml(p.name)}" style="max-height:56px;object-fit:contain;" />` : `<span style="font-size:28px;color:#1255a6;">🤝</span>`}
          </div>
          <p style="font-size:12px;font-weight:700;text-transform:uppercase;color:#1255a6;margin-bottom:4px;">${escapeHtml(p.cooperationType)}</p>
          <h3 class="h3-card" style="font-size:16px;">${escapeHtml(p.name)}</h3>
          <p class="text-sm text-muted">${escapeHtml(p.description)}</p>
        </div>
      </article>
    `;
  }

  function enterpriseCardHtml(e) {
    const img = e.coverImage || "assets/images/artisan-workshop.jpg";
    return `
      <article class="card card-hover">
        <div style="background:#f0f7ff;overflow:hidden;">
          <img src="${escapeHtml(img)}" alt="${escapeHtml(e.name)}" style="width:100%;aspect-ratio:16/10;object-fit:cover;" loading="lazy" />
        </div>
        <div class="card-pad" style="flex:1;display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
              <span class="badge badge-blue">${escapeHtml(e.businessType)}</span>
              <span class="badge badge-gray">${escapeHtml(e.industry)}</span>
            </div>
            <h3 class="h3-card">${escapeHtml(e.name)}</h3>
            <p class="text-xs text-muted" style="margin-bottom:8px;">📍 ${escapeHtml(e.ward)}, ${escapeHtml(e.province)}</p>
            <p class="text-sm text-muted">${escapeHtml(e.description)}</p>
          </div>
          <div style="margin-top:16px;padding-top:12px;border-top:1px solid #f1f5f9;">
            <a href="doanh-nghiep-chi-tiet.html?slug=${encodeURIComponent(e.slug)}" style="font-size:14px;font-weight:600;color:#1255a6;">Xem câu chuyện thương hiệu →</a>
          </div>
        </div>
      </article>
    `;
  }

  function formatRichText(text) {
    return String(text || "")
      .split("\n\n")
      .map((block) => {
        const t = block.trim();
        if (!t) return "";
        const bold = (s) => escapeHtml(s).replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
        if (t.startsWith("### ")) {
          return `<h2 style="font-size:22px;font-weight:700;color:#1255a6;margin:28px 0 12px;">${escapeHtml(t.replace(/^###\s+/, ""))}</h2>`;
        }
        if (t.startsWith("- ") || /^\d+\.\s/.test(t)) {
          const items = t
            .split("\n")
            .map((line) => `<li style="margin-bottom:8px;">${bold(line.replace(/^(-|\d+\.)\s+/, ""))}</li>`)
            .join("");
          return `<ul style="padding-left:20px;margin:16px 0;">${items}</ul>`;
        }
        return `<p style="margin:14px 0;line-height:1.75;font-size:16px;">${bold(t)}</p>`;
      })
      .join("");
  }

  function initHomeJourneyStepper() {
    const tabsEl = document.getElementById("home-journey-tabs");
    const detailEl = document.getElementById("home-journey-detail");
    if (!tabsEl || !detailEl) return;

    const steps = [
      {
        num: "01",
        title: "Đăng ký trực tuyến",
        badge: "Bước 01 • Tiếp nhận hồ sơ",
        desc: "Doanh nghiệp, HTX, hộ kinh doanh hoặc chủ thể OCOP gửi thông tin cơ bản, sản phẩm chủ lực và lựa chọn khóa đào tạo phù hợp.",
        actionLabel: "Gửi hồ sơ đăng ký →",
        actionHref: "dang-ky.html",
      },
      {
        num: "02",
        title: "Khảo sát đầu vào",
        badge: "Bước 02 • Đánh giá hiện trạng",
        desc: "Bộ phận điều phối Nocal liên hệ tư vấn, rà soát mức độ sẵn sàng về thương hiệu, bao bì, hồ sơ nguồn gốc và xác nhận lớp phù hợp.",
        actionLabel: "Xem tiêu chí khảo sát →",
        actionHref: "quyen-loi.html",
      },
      {
        num: "03",
        title: "Đào tạo & coaching",
        badge: "Bước 03 • Thực hành chuyên sâu",
        desc: "Cử 01–02 đại diện tham gia trọn vẹn 04 buổi đào tạo chuyên môn kết hợp 04 buổi coaching nhóm trực tiếp trên chính sản phẩm thực tế.",
        actionLabel: "Xem lộ trình 04 khóa →",
        actionHref: "dao-tao.html",
      },
      {
        num: "04",
        title: "Hoàn thiện kế hoạch",
        badge: "Bước 04 • Nghiệm thu đầu ra",
        desc: "Xây dựng hoàn chỉnh bộ hồ sơ thương hiệu/sản phẩm, câu chuyện bản địa và kế hoạch truyền thông – kinh doanh khả thi theo nguồn lực.",
        actionLabel: "Xem đầu ra mẫu →",
        actionHref: "khoa-hoc.html?slug=nen-tang-thuong-hieu",
      },
      {
        num: "05",
        title: "Hỗ trợ triển khai",
        badge: "Bước 05 • Truyền thông & thị trường",
        desc: "Kích hoạt quyền lợi truyền thông trên hệ sinh thái Nocal, chuẩn hóa gian hàng Nocal Mall, kết nối phân phối và đánh giá lại sau 30 ngày.",
        actionLabel: "Xem toàn bộ quyền lợi →",
        actionHref: "quyen-loi.html",
      },
    ];

    function renderStep(idx) {
      const s = steps[idx] || steps[0];
      tabsEl.querySelectorAll(".journey-step-btn").forEach((btn, i) => {
        const active = i === idx;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      detailEl.innerHTML = `
        <div style="flex:1;min-width:260px;">
          <span class="badge badge-blue" style="margin-bottom:8px;">${escapeHtml(s.badge)}</span>
          <h3 class="h3-card" style="font-size:20px;margin-bottom:6px;">${escapeHtml(s.num)}. ${escapeHtml(s.title)}</h3>
          <p class="text-sm text-muted" style="margin:0;">${escapeHtml(s.desc)}</p>
        </div>
        <a href="${escapeHtml(s.actionHref)}" class="btn btn-primary btn-pill">${escapeHtml(s.actionLabel)}</a>
      `;
    }

    tabsEl.innerHTML = steps
      .map(
        (s, idx) => `
      <button type="button" class="journey-step-btn ${idx === 0 ? "is-active" : ""}" data-step-idx="${idx}" aria-pressed="${idx === 0 ? "true" : "false"}">
        <span class="journey-step-num">${s.num}</span>
        <span>${escapeHtml(s.title)}</span>
      </button>`
      )
      .join("");

    tabsEl.querySelectorAll(".journey-step-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderStep(Number(btn.getAttribute("data-step-idx") || 0));
      });
    });

    renderStep(0);
  }

  function initHomeQuarterSpotlight(sortedCourses) {
    const tabsEl = document.getElementById("home-quarter-tabs");
    const spotlightEl = document.getElementById("home-course-spotlight");
    if (!tabsEl || !spotlightEl || !sortedCourses.length) return;

    function renderCourse(idx) {
      const c = sortedCourses[idx] || sortedCourses[0];
      const st = COURSE_STATUS_LABELS[c.status] || { label: c.status, cls: "badge-blue" };
      tabsEl.querySelectorAll(".quarter-tab").forEach((btn, i) => {
        const active = i === idx;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      const topicsHtml = (c.topics || [])
        .map(
          (t) => `
          <div class="card-blue" style="padding:16px;">
            <p style="font-size:12px;font-weight:700;text-transform:uppercase;color:#1255a6;margin-bottom:4px;">Chủ đề 0${t.topicNumber}</p>
            <h4 class="h3-card" style="font-size:16px;margin-bottom:6px;">${escapeHtml(t.title)}</h4>
            <p class="text-xs text-muted" style="margin:0;">${escapeHtml(t.description)}</p>
          </div>`
        )
        .join("");

      spotlightEl.innerHTML = `
        <div class="split-even" style="gap:32px;align-items:start;">
          <div>
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-bottom:12px;">
              <span class="pill-label">${escapeHtml(c.quarter)} • ${escapeHtml(c.periodLabel)}</span>
              <span class="badge ${st.cls}">${escapeHtml(st.label)}</span>
            </div>
            <h3 class="h2-section" style="font-size:28px;margin-bottom:10px;">${escapeHtml(c.title)}</h3>
            <p class="lead" style="margin-bottom:16px;">${escapeHtml(c.description)}</p>
            <p class="text-sm text-muted" style="margin-bottom:20px;"><strong>Đầu ra dự kiến:</strong> ${escapeHtml(c.output)}</p>
            <div class="flex-wrap-gap">
              <a href="khoa-hoc.html?slug=${encodeURIComponent(c.slug)}" class="btn btn-outline btn-pill">Xem giáo trình chi tiết →</a>
              ${
                c.status === "RECRUITING"
                  ? `<a href="dang-ky.html?course=${encodeURIComponent(c.slug)}" class="btn btn-primary btn-pill">Đăng ký khóa này →</a>`
                  : `<a href="dang-ky.html?course=tu-van" class="btn btn-secondary btn-pill">Nhận thông báo mở lớp</a>`
              }
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;">
              <div class="metric-tile" style="padding:12px 14px;">
                <p style="font-size:22px;font-weight:800;color:#1255a6;margin:0;">04 buổi</p>
                <p class="text-xs text-muted" style="margin:0;">Đào tạo chuyên môn</p>
              </div>
              <div class="metric-tile" style="padding:12px 14px;">
                <p style="font-size:22px;font-weight:800;color:#1255a6;margin:0;">04 buổi</p>
                <p class="text-xs text-muted" style="margin:0;">Coaching theo nhóm</p>
              </div>
            </div>
            ${topicsHtml}
          </div>
        </div>
      `;
    }

    tabsEl.innerHTML = sortedCourses
      .map(
        (c, idx) => `
      <button type="button" role="tab" class="quarter-tab ${idx === 0 ? "is-active" : ""}" data-course-idx="${idx}" aria-selected="${idx === 0 ? "true" : "false"}">
        <span class="quarter-tab-sub">${escapeHtml(c.quarter)} • ${escapeHtml(c.periodLabel)}</span>
        <span class="quarter-tab-title">${escapeHtml(c.title)}</span>
      </button>`
      )
      .join("");

    tabsEl.querySelectorAll(".quarter-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderCourse(Number(btn.getAttribute("data-course-idx") || 0));
      });
    });

    renderCourse(0);
  }

  async function initHomePage() {
    if (
      !document.getElementById("home-journey-tabs") &&
      !document.getElementById("home-partners-grid") &&
      !document.getElementById("home-quarter-tabs") &&
      !document.getElementById("home-courses-grid")
    ) {
      return;
    }
    const [courses, products, news, experts, partners, settings] = await Promise.all([
      loadJson("courses"),
      loadJson("products"),
      loadJson("news"),
      loadJson("experts"),
      loadJson("partners"),
      loadJson("settings"),
    ]);

    const sorted = sortCourses(courses || []);
    initHomeQuarterSpotlight(sorted);
    initHomeJourneyStepper();

    const coursesEl = document.getElementById("home-courses-grid");
    if (coursesEl) coursesEl.innerHTML = sorted.map(courseCardHtml).join("");
    const productsEl = document.getElementById("home-products-grid");
    if (productsEl) productsEl.innerHTML = (products || []).slice(0, 3).map(productCardHtml).join("");
    const newsEl = document.getElementById("home-news-grid");
    if (newsEl) newsEl.innerHTML = (news || []).slice(0, 3).map(newsCardHtml).join("");
    const expertsEl = document.getElementById("home-experts-grid");
    if (expertsEl) expertsEl.innerHTML = (experts || []).slice(0, 3).map((ex) => expertCardHtml(ex, sorted)).join("");
    const partnersEl = document.getElementById("home-partners-grid");
    if (partnersEl) partnersEl.innerHTML = (partners || []).slice(0, 4).map(partnerCardHtml).join("");

    const launchNote = document.getElementById("home-launch-note");
    if (launchNote && settings && settings.launch_event_note) {
      launchNote.textContent = "Sự kiện ra mắt: " + settings.launch_event_note;
    }
  }

  async function initCoursesPage() {
    const grid = document.getElementById("courses-list-grid");
    const topicsGrid = document.getElementById("topics-list-grid");
    if (!grid) return;

    const courses = sortCourses((await loadJson("courses")) || []);
    const qInput = document.getElementById("course-search");
    const qtrSel = document.getElementById("quarter-filter");
    const stSel = document.getElementById("status-filter");

    function render() {
      const q = (qInput.value || "").trim().toLowerCase();
      const qtr = qtrSel.value;
      const st = stSel.value;
      const filtered = courses.filter((c) => {
        if (qtr && String(c.quarterNumber) !== qtr) return false;
        if (st && c.status !== st) return false;
        if (q && !`${c.title} ${c.description} ${c.output}`.toLowerCase().includes(q)) return false;
        return true;
      });
      grid.innerHTML = filtered.length
        ? filtered.map(courseCardHtml).join("")
        : `<div class="empty-state" style="grid-column:1/-1;"><h3>Không tìm thấy khóa học phù hợp</h3><p class="text-muted">Vui lòng đặt lại bộ lọc để xem toàn bộ 04 khóa năm 2027.</p></div>`;
    }

    document.getElementById("course-filter-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      render();
    });
    document.getElementById("course-filter-reset")?.addEventListener("click", () => {
      qInput.value = "";
      qtrSel.value = "";
      stSel.value = "";
      render();
    });

    render();

    if (topicsGrid) {
      const topics = courses
        .flatMap((c) => (c.topics || []).map((t) => ({ ...t, course: c })))
        .sort((a, b) => a.topicNumber - b.topicNumber);
      topicsGrid.innerHTML = topics
        .map(
          (t) => `
          <div class="card card-pad">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
              <span class="badge badge-blue">Chủ đề 0${t.topicNumber}</span>
              <a href="khoa-hoc.html?slug=${encodeURIComponent(t.course.slug)}" style="font-size:12px;font-weight:600;color:#1255a6;">${escapeHtml(t.course.quarter)} • ${escapeHtml(t.course.title)}</a>
            </div>
            <h3 class="h3-card">${escapeHtml(t.title)}</h3>
            <p class="text-sm text-muted">${escapeHtml(t.description)}</p>
            <p class="text-xs text-muted" style="margin-top:8px;">${escapeHtml(t.content)}</p>
          </div>
        `
        )
        .join("");
    }
  }

  async function initCourseDetailPage() {
    const heroEl = document.getElementById("course-detail-hero");
    if (!heroEl) return;

    const slug = getParam("slug") || "nen-tang-thuong-hieu";
    const [courses, benefits, experts] = await Promise.all([
      loadJson("courses"),
      loadJson("benefits"),
      loadJson("experts"),
    ]);
    const c = (courses || []).find((item) => item.slug === slug) || (courses || [])[0];
    if (!c) return;

    document.title = `${c.quarter} – ${c.title} | Cất Cánh Thương Hiệu 2027`;
    const st = COURSE_STATUS_LABELS[c.status] || { label: c.status, cls: "badge-blue" };
    const isClosed = c.status === "CLOSED" || c.status === "COMPLETED";

    document.getElementById("cd-breadcrumb").textContent = c.title;
    document.getElementById("cd-quarter").textContent = `${c.quarter} • ${c.periodLabel}`;
    const badge = document.getElementById("cd-status-badge");
    badge.textContent = st.label;
    badge.className = `badge ${st.cls}`;
    document.getElementById("cd-title").textContent = c.title;
    document.getElementById("cd-desc").textContent = c.description;
    document.getElementById("cd-period").textContent = c.periodLabel;
    document.getElementById("cd-location-summary").textContent =
      c.scheduleApproved && c.location
        ? `${c.location}${c.feeText ? " • " + c.feeText : ""}`
        : "Chỉ công bố khi được Nocal phê duyệt chính thức";

    const ctaBtn = document.getElementById("cd-cta-primary");
    ctaBtn.href = isClosed ? "dang-ky.html?course=tu-van" : `dang-ky.html?course=${encodeURIComponent(c.slug)}`;
    ctaBtn.textContent = isClosed ? "Nhận thông báo khóa tiếp theo →" : "Đăng ký khóa học này →";

    document.getElementById("cd-objectives").textContent = c.objectives;
    document.getElementById("cd-audience").textContent = c.targetAudience;
    document.getElementById("cd-output").textContent = c.output;

    const schedBox = document.getElementById("cd-schedule-box");
    schedBox.innerHTML = c.scheduleApproved
      ? `<p><strong>Lịch học:</strong> ${escapeHtml(c.scheduleText || "")}</p>
         <p><strong>Địa điểm:</strong> ${escapeHtml(c.location || "")}</p>
         <p><strong>Học phí:</strong> ${escapeHtml(c.feeText || "")}</p>`
      : `<p class="text-muted">Ngày khai giảng chi tiết, địa điểm tổ chức và mức phí (nếu áp dụng) đang chờ phê duyệt chính thức. Doanh nghiệp có thể đăng ký trước để nhận thông báo sớm.</p>`;

    const accWrap = document.getElementById("cd-topics-accordion");
    accWrap.innerHTML = (c.topics || [])
      .map(
        (t) => `
      <div class="accordion-item is-open">
        <button type="button" class="accordion-btn" aria-expanded="true">
          <div>
            <span class="badge badge-blue" style="margin-bottom:6px;">Chủ đề 0${t.topicNumber}</span>
            <h3 class="h3-card" style="margin:0;">${escapeHtml(t.title)}</h3>
            <p class="text-sm text-muted" style="margin:4px 0 0;">${escapeHtml(t.description)}</p>
          </div>
          <span class="accordion-chevron">▾</span>
        </button>
        <div class="accordion-body">
          <p style="margin-bottom:14px;color:#222;">${escapeHtml(t.content)}</p>
          <div class="grid grid-2" style="gap:12px;">
            ${(t.sessions || [])
              .map(
                (s) => `
              <div style="background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:12px;">
                <span class="badge ${s.sessionType === "TRAINING" ? "badge-blue" : "badge-green"}">${s.sessionType === "TRAINING" ? "Đào tạo" : "Coaching"}</span>
                <p style="margin:8px 0 0;font-weight:600;font-size:14px;color:#222;">${escapeHtml(s.title)}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </div>`
      )
      .join("");

    const matchedExperts = (experts || []).filter((e) => (e.courseSlugs || []).includes(c.slug));
    const expSec = document.getElementById("cd-experts-section");
    if (matchedExperts.length > 0 && expSec) {
      expSec.style.display = "block";
      document.getElementById("cd-experts-grid").innerHTML = matchedExperts
        .map((e) => expertCardHtml(e, courses))
        .join("");
    }

    document.getElementById("cd-benefits-grid").innerHTML = (benefits || [])
      .slice(0, 4)
      .map(
        (b) => `
      <div class="card-blue">
        <p style="font-size:12px;font-weight:700;text-transform:uppercase;color:#1255a6;margin-bottom:4px;">${escapeHtml(b.category)}</p>
        <h3 class="h3-card">${escapeHtml(b.title)}</h3>
        <p class="text-sm text-muted">${escapeHtml(b.description)}</p>
      </div>
    `
      )
      .join("");

    const faqWrap = document.getElementById("cd-faq-accordion");
    faqWrap.innerHTML = (c.faqs || [])
      .map(
        (f, i) => `
      <div class="accordion-item ${i === 0 ? "is-open" : ""}">
        <button type="button" class="accordion-btn" aria-expanded="${i === 0 ? "true" : "false"}">
          <h3 class="h3-card" style="margin:0;font-size:16px;">${escapeHtml(f.q)}</h3>
          <span class="accordion-chevron">▾</span>
        </button>
        <div class="accordion-body">${escapeHtml(f.a)}</div>
      </div>`
      )
      .join("");

    window.CCTH_UI.initAccordions();
  }

  async function initBenefitsPage() {
    const grid = document.getElementById("benefits-grid");
    const chips = document.getElementById("benefit-chips");
    if (!grid || !chips) return;

    const benefits = (await loadJson("benefits")) || [];
    let activeCat = "";

    function renderChips() {
      chips.innerHTML =
        `<button type="button" class="chip ${!activeCat ? "is-active" : ""}" data-cat="">Tất cả 7 nhóm</button>` +
        window.CCTH.BENEFIT_CATEGORIES.map(
          (c) => `<button type="button" class="chip ${activeCat === c ? "is-active" : ""}" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`
        ).join("");
      chips.querySelectorAll(".chip").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.getAttribute("data-cat") || "";
          renderChips();
          renderList();
        });
      });
    }

    const HIGHLIGHT_RE =
      /(\b\d{1,2}(?:[–-]\d{1,2})?\s*(?:buổi|phút|nhóm|doanh nghiệp|hồ sơ|đại diện|chủ đề|báo cáo|ngày)(?:\/(?:khóa|buổi|nhóm))?|Nocal Mall|Nocal Social|OOH\/DOOH|OOH|DOOH|Hương Sắc Việt Nam|OCOP|PR)/gi;

    function highlightText(str) {
      return escapeHtml(str).replace(HIGHLIGHT_RE, '<mark class="hl-term">$1</mark>');
    }

    function renderList() {
      const list = activeCat ? benefits.filter((b) => b.category === activeCat) : benefits;
      grid.innerHTML = list
        .map((b) => {
          const tagsHtml = Array.isArray(b.highlights) && b.highlights.length
            ? `<div class="benefit-tags">${b.highlights.map((tag) => `<span class="benefit-tag">✦ ${escapeHtml(tag)}</span>`).join("")}</div>`
            : "";
          return `
        <article class="card card-pad">
          <div>
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;margin-bottom:10px;">
              <span style="font-size:12px;font-weight:700;text-transform:uppercase;color:#1255a6;">${escapeHtml(b.category)}</span>
              <span class="badge ${b.approvalStatus === "APPROVED" ? "badge-green" : "badge-amber"}">${b.approvalStatus === "APPROVED" ? "Đã phê duyệt" : "Đề xuất theo kế hoạch"}</span>
            </div>
            <h3 class="h3-card benefit-card-title">${escapeHtml(b.title)}</h3>
            <p class="text-sm text-muted" style="margin-bottom:12px;">${highlightText(b.description)}</p>
            ${tagsHtml}
            <div style="border-top:1px solid #e2e8f0;padding-top:12px;display:flex;flex-direction:column;gap:6px;font-size:14px;">
              <p style="margin:0;"><strong class="meta-label">Đầu ra:</strong> <span class="text-muted">${highlightText(b.deliverables)}</span></p>
              <p style="margin:0;"><strong class="meta-label">Áp dụng:</strong> <span class="text-muted">${highlightText(b.targetAudience)}</span></p>
              <p style="margin:0;"><strong class="meta-label">Điều kiện:</strong> <span class="text-muted">${highlightText(b.conditions)}</span></p>
            </div>
          </div>
        </article>`;
        })
        .join("");
    }

    renderChips();
    renderList();
  }

  async function initExpertsPage() {
    const grid = document.getElementById("experts-grid");
    const chips = document.getElementById("expert-chips");
    const mapGrid = document.getElementById("experts-course-map");
    if (!grid) return;

    const [experts, courses] = await Promise.all([loadJson("experts"), loadJson("courses")]);
    const fields = Array.from(new Set((experts || []).map((e) => e.expertise)));
    let activeField = "";

    function render() {
      if (chips) {
        chips.innerHTML =
          `<button type="button" class="chip ${!activeField ? "is-active" : ""}" data-f="">Tất cả lĩnh vực</button>` +
          fields
            .map((f) => `<button type="button" class="chip ${activeField === f ? "is-active" : ""}" data-f="${escapeHtml(f)}">${escapeHtml(f)}</button>`)
            .join("");
        chips.querySelectorAll(".chip").forEach((b) =>
          b.addEventListener("click", () => {
            activeField = b.getAttribute("data-f") || "";
            render();
          })
        );
      }
      const list = activeField ? experts.filter((e) => e.expertise === activeField) : experts;
      grid.innerHTML = list.map((ex) => expertCardHtml(ex, courses || [])).join("");
    }

    render();

    if (mapGrid) {
      const grouped = Array.from(new Set((experts || []).map((e) => e.expertise))).map((field) => {
        const members = (experts || []).filter((e) => e.expertise === field);
        return { field, members };
      });
      mapGrid.innerHTML = grouped
        .map(
          ({ field, members }) => `
        <div class="card card-pad">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
            <span class="badge badge-blue">${escapeHtml(field)}</span>
            <span class="text-xs text-muted">${members.length} chuyên gia công bố</span>
          </div>
          <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:8px;font-size:14px;">
            ${members
              .map(
                (m) => `
              <li style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
                <span><strong>${escapeHtml(m.fullName)}</strong> — <span class="text-muted">${escapeHtml(m.position)}</span></span>
                <a href="chuyen-gia-chi-tiet.html?slug=${encodeURIComponent(m.slug)}" style="font-weight:600;color:#1255a6;white-space:nowrap;">Hồ sơ →</a>
              </li>`
              )
              .join("")}
          </ul>
        </div>`
        )
        .join("");
    }
  }

  async function initExpertDetailPage() {
    const titleEl = document.getElementById("exd-name");
    if (!titleEl) return;

    const slug = getParam("slug");
    const [experts, courses] = await Promise.all([loadJson("experts"), loadJson("courses")]);
    const ex = (experts || []).find((e) => e.slug === slug) || (experts || [])[0];
    if (!ex) return;

    document.title = `${ex.fullName} | Chuyên gia`;
    document.getElementById("exd-breadcrumb").textContent = ex.fullName;
    document.getElementById("exd-avatar").src = ex.avatar || "assets/images/expert-consultant.jpg";
    document.getElementById("exd-avatar").alt = ex.fullName;
    document.getElementById("exd-expertise").textContent = ex.expertise;
    titleEl.textContent = ex.fullName;
    document.getElementById("exd-position").textContent = ex.position;
    document.getElementById("exd-bio").textContent = ex.biography;
    document.getElementById("exd-exp").textContent = ex.experience;

    const assigned = (courses || []).filter((c) => (ex.courseSlugs || []).includes(c.slug));
    document.getElementById("exd-courses").innerHTML = assigned
      .map(
        (c) => `
      <a href="khoa-hoc.html?slug=${encodeURIComponent(c.slug)}" class="card card-hover card-pad">
        <span style="font-size:12px;font-weight:700;color:#1255a6;text-transform:uppercase;">${escapeHtml(c.quarter)}</span>
        <h3 class="h3-card" style="margin-top:4px;">${escapeHtml(c.title)}</h3>
        <p class="text-xs text-muted">${escapeHtml((c.topics || []).map((t) => t.title).join(" • "))}</p>
      </a>`
      )
      .join("");
  }

  async function initProductsPage() {
    const grid = document.getElementById("products-grid");
    if (!grid) return;

    const [products, settings] = await Promise.all([loadJson("products"), loadJson("settings")]);
    const provSel = document.getElementById("prod-province");
    const catSel = document.getElementById("prod-category");
    const qInput = document.getElementById("prod-q");
    const wardInput = document.getElementById("prod-ward");
    const pagWrap = document.getElementById("products-pagination");

    window.CCTH.PROVINCES.forEach((p) => {
      const o = document.createElement("option");
      o.value = p;
      o.textContent = p;
      provSel.appendChild(o);
    });
    window.CCTH.PRODUCT_CATEGORIES.forEach((c) => {
      const o = document.createElement("option");
      o.value = c;
      o.textContent = c;
      catSel.appendChild(o);
    });

    let page = 1;
    const pageSize = 6;

    function render() {
      const q = (qInput.value || "").trim().toLowerCase();
      const prov = provSel.value;
      const ward = (wardInput.value || "").trim().toLowerCase();
      const cat = catSel.value;

      const filtered = (products || []).filter((p) => {
        if (prov && p.province !== prov) return false;
        if (ward && !p.ward.toLowerCase().includes(ward)) return false;
        if (cat && p.category !== cat) return false;
        if (q && !`${p.name} ${p.ownerName} ${p.origin}`.toLowerCase().includes(q)) return false;
        return true;
      });

      const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
      if (page > totalPages) page = 1;
      const slice = filtered.slice((page - 1) * pageSize, page * pageSize);

      grid.innerHTML = slice.length
        ? slice.map(productCardHtml).join("")
        : `<div class="empty-state" style="grid-column:1/-1;"><h3>Không tìm thấy sản phẩm phù hợp</h3><p class="text-muted">Vui lòng đặt lại bộ lọc để xem toàn bộ danh mục sản phẩm Việt.</p></div>`;

      if (pagWrap) {
        if (totalPages <= 1) {
          pagWrap.innerHTML = "";
        } else {
          pagWrap.innerHTML = Array.from({ length: totalPages }, (_, i) => i + 1)
            .map((pNum) => `<button type="button" class="page-btn ${pNum === page ? "is-active" : ""}" data-page="${pNum}">${pNum}</button>`)
            .join("");
          pagWrap.querySelectorAll(".page-btn").forEach((b) =>
            b.addEventListener("click", () => {
              page = Number(b.getAttribute("data-page"));
              render();
            })
          );
        }
      }
    }

    document.getElementById("prod-filter-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      page = 1;
      render();
    });
    document.getElementById("prod-filter-reset")?.addEventListener("click", () => {
      qInput.value = "";
      provSel.value = "";
      wardInput.value = "";
      catSel.value = "";
      page = 1;
      render();
    });

    const mallLink = document.getElementById("link-nocal-mall");
    const chosoLink = document.getElementById("link-choso");
    if (mallLink && settings?.nocal_mall_url) {
      mallLink.href = settings.nocal_mall_url;
      mallLink.style.display = "inline-flex";
    }
    if (chosoLink && settings?.connect_choso_url) {
      chosoLink.href = settings.connect_choso_url;
      chosoLink.style.display = "inline-flex";
    }

    render();
  }

  async function initProductDetailPage() {
    const titleEl = document.getElementById("pd-name");
    if (!titleEl) return;

    const slug = getParam("slug");
    const [products, enterprises] = await Promise.all([loadJson("products"), loadJson("enterprises")]);
    const p = (products || []).find((item) => item.slug === slug) || (products || [])[0];
    if (!p) return;

    document.title = `${p.name} | Sản phẩm Việt`;
    document.getElementById("pd-breadcrumb").textContent = p.name;
    document.getElementById("pd-category").textContent = p.category;
    titleEl.textContent = p.name;
    document.getElementById("pd-location").textContent = `📍 ${p.ward}, ${p.province}`;
    document.getElementById("pd-desc").textContent = p.description;
    document.getElementById("pd-origin").textContent = p.origin;
    document.getElementById("pd-specs").textContent = p.specifications;

    const ent = (enterprises || []).find((e) => e.slug === p.enterpriseSlug);
    document.getElementById("pd-owner").innerHTML = ent
      ? `<a href="doanh-nghiep-chi-tiet.html?slug=${encodeURIComponent(ent.slug)}" style="color:#1255a6;text-decoration:underline;">${escapeHtml(p.ownerName)}</a>`
      : escapeHtml(p.ownerName);

    const imgs = Array.isArray(p.images) && p.images.length ? p.images : ["assets/images/craft-products-vietnam.jpg"];
    const mainImg = document.getElementById("pd-main-img");
    mainImg.src = imgs[0];
    mainImg.alt = p.name;

    const thumbs = document.getElementById("pd-thumbs");
    if (thumbs && imgs.length > 1) {
      thumbs.innerHTML = imgs
        .map((src, i) => `<img src="${escapeHtml(src)}" alt="${escapeHtml(p.name)} ${i + 1}" style="width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:8px;border:1px solid #cbd5e1;cursor:pointer;" data-src="${escapeHtml(src)}" />`)
        .join("");
      thumbs.querySelectorAll("img").forEach((imgEl) =>
        imgEl.addEventListener("click", () => {
          mainImg.src = imgEl.getAttribute("data-src");
        })
      );
    }

    const related = (products || []).filter((item) => item.id !== p.id).slice(0, 3);
    document.getElementById("pd-related").innerHTML = related.map(productCardHtml).join("");
  }

  async function initEnterprisesPage() {
    const grid = document.getElementById("enterprises-grid");
    if (!grid) return;

    const [enterprises, courses] = await Promise.all([loadJson("enterprises"), loadJson("courses")]);
    const qInput = document.getElementById("ent-q");
    const indInput = document.getElementById("ent-industry");
    const provSel = document.getElementById("ent-province");
    const courseSel = document.getElementById("ent-course");

    window.CCTH.PROVINCES.forEach((p) => {
      const o = document.createElement("option");
      o.value = p;
      o.textContent = p;
      provSel.appendChild(o);
    });
    (courses || []).forEach((c) => {
      const o = document.createElement("option");
      o.value = c.slug;
      o.textContent = `${c.quarter}: ${c.title}`;
      courseSel.appendChild(o);
    });

    function render() {
      const q = (qInput.value || "").trim().toLowerCase();
      const ind = (indInput.value || "").trim().toLowerCase();
      const prov = provSel.value;
      const cSlug = courseSel.value;

      const filtered = (enterprises || []).filter((e) => {
        if (prov && e.province !== prov) return false;
        if (ind && !e.industry.toLowerCase().includes(ind)) return false;
        if (cSlug && e.courseSlug !== cSlug) return false;
        if (q && !`${e.name} ${e.description} ${e.industry}`.toLowerCase().includes(q)) return false;
        return true;
      });

      grid.innerHTML = filtered.length
        ? filtered.map(enterpriseCardHtml).join("")
        : `<div class="empty-state" style="grid-column:1/-1;"><h3>Không tìm thấy doanh nghiệp phù hợp</h3><p class="text-muted">Vui lòng đặt lại bộ lọc để xem toàn bộ hồ sơ.</p></div>`;
    }

    document.getElementById("ent-filter-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      render();
    });
    document.getElementById("ent-filter-reset")?.addEventListener("click", () => {
      qInput.value = "";
      indInput.value = "";
      provSel.value = "";
      courseSel.value = "";
      render();
    });
    render();
  }

  async function initEnterpriseDetailPage() {
    const nameEl = document.getElementById("ed-name");
    if (!nameEl) return;

    const slug = getParam("slug");
    const [enterprises, products, courses] = await Promise.all([
      loadJson("enterprises"),
      loadJson("products"),
      loadJson("courses"),
    ]);
    const e = (enterprises || []).find((item) => item.slug === slug) || (enterprises || [])[0];
    if (!e) return;

    document.title = `${e.name} | Doanh nghiệp Việt`;
    document.getElementById("ed-breadcrumb").textContent = e.name;
    document.getElementById("ed-cover").src = e.coverImage || "assets/images/artisan-workshop.jpg";
    document.getElementById("ed-cover").alt = e.name;
    document.getElementById("ed-type").textContent = e.businessType;
    document.getElementById("ed-industry").textContent = e.industry;
    const c = (courses || []).find((cr) => cr.slug === e.courseSlug);
    if (c) {
      const cBadge = document.getElementById("ed-course");
      cBadge.textContent = `${c.quarter}: ${c.title}`;
      cBadge.style.display = "inline-flex";
    }
    nameEl.textContent = e.name;
    document.getElementById("ed-location").textContent = `📍 ${e.ward}, ${e.province}`;
    document.getElementById("ed-desc").textContent = e.description;
    document.getElementById("ed-story").textContent = e.story;
    document.getElementById("ed-evidence").textContent = e.resultsEvidence || "";

    const entProds = (products || []).filter((p) => p.enterpriseSlug === e.slug);
    document.getElementById("ed-products").innerHTML = entProds.map(productCardHtml).join("");
  }

  async function initNewsPage() {
    const grid = document.getElementById("news-grid");
    const chips = document.getElementById("news-chips");
    const featWrap = document.getElementById("news-featured");
    if (!grid || !chips) return;

    const news = (await loadJson("news")) || [];
    let activeCat = "";

    function render() {
      chips.innerHTML =
        `<button type="button" class="chip ${!activeCat ? "is-active" : ""}" data-cat="">Tất cả chuyên mục</button>` +
        window.CCTH.NEWS_CATEGORIES.map(
          (c) => `<button type="button" class="chip ${activeCat === c ? "is-active" : ""}" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`
        ).join("");
      chips.querySelectorAll(".chip").forEach((b) =>
        b.addEventListener("click", () => {
          activeCat = b.getAttribute("data-cat") || "";
          render();
        })
      );

      const filtered = activeCat ? news.filter((n) => n.category === activeCat) : news;
      const featured = !activeCat ? filtered.find((n) => n.featured) || filtered[0] : null;
      const list = featured ? filtered.filter((n) => n.id !== featured.id) : filtered;

      if (featWrap) {
        featWrap.innerHTML = featured
          ? `
          <article class="card" style="background:rgba(240,247,255,0.65);border-color:#dbeafe;margin-top:24px;">
            <div class="split-even" style="gap:0;">
              <div>
                <img src="${escapeHtml(featured.thumbnail || "assets/images/about-training-coaching.jpg")}" alt="${escapeHtml(featured.title)}" style="width:100%;height:100%;min-height:260px;object-fit:cover;" />
              </div>
              <div class="card-pad">
                <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:12px;">
                  <span class="badge badge-blue">Bài nổi bật</span>
                  <span style="font-size:12px;font-weight:700;color:#1255a6;">${escapeHtml(featured.category)}</span>
                  <span class="text-xs text-muted">📅 ${escapeHtml(formatDateVi(featured.publishedAt))}</span>
                </div>
                <h2 class="h2-section" style="font-size:26px;"><a href="tin-tuc-chi-tiet.html?slug=${encodeURIComponent(featured.slug)}">${escapeHtml(featured.title)}</a></h2>
                <p class="text-muted" style="margin-bottom:16px;">${escapeHtml(featured.excerpt)}</p>
                <a href="tin-tuc-chi-tiet.html?slug=${encodeURIComponent(featured.slug)}" class="btn btn-outline">Đọc chi tiết →</a>
              </div>
            </div>
          </article>`
          : "";
      }

      grid.innerHTML = list.map(newsCardHtml).join("");
    }

    render();
  }

  async function initNewsDetailPage() {
    const titleEl = document.getElementById("nd-title");
    if (!titleEl) return;

    const slug = getParam("slug");
    const news = (await loadJson("news")) || [];
    const a = news.find((item) => item.slug === slug) || news[0];
    if (!a) return;

    document.title = `${a.title} | Tin tức`;
    document.getElementById("nd-breadcrumb").textContent = a.title;
    document.getElementById("nd-category").textContent = a.category;
    titleEl.textContent = a.title;
    document.getElementById("nd-author").textContent = "👤 " + a.author;
    document.getElementById("nd-date").textContent = "📅 " + formatDateVi(a.publishedAt);
    document.getElementById("nd-thumb").src = a.thumbnail || "assets/images/about-training-coaching.jpg";
    document.getElementById("nd-thumb").alt = a.title;
    document.getElementById("nd-excerpt").textContent = a.excerpt;
    document.getElementById("nd-content").innerHTML = formatRichText(a.content);

    const copyBtn = document.getElementById("nd-copy-link");
    copyBtn?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        copyBtn.textContent = "✓ Đã sao chép link";
        setTimeout(() => (copyBtn.textContent = "🔗 Sao chép link"), 2000);
      } catch {}
    });

    const related = news.filter((item) => item.id !== a.id).slice(0, 3);
    document.getElementById("nd-related").innerHTML = related.map(newsCardHtml).join("");
  }

  async function initPartnersAndOtherPages() {
    const ptGrid = document.getElementById("partners-grid");
    if (ptGrid) {
      const partners = (await loadJson("partners")) || [];
      ptGrid.innerHTML = partners.map(partnerCardHtml).join("");
    }

    const regCoursesGrid = document.getElementById("reg-courses-quick");
    if (regCoursesGrid) {
      const courses = sortCourses((await loadJson("courses")) || []);
      regCoursesGrid.innerHTML = courses
        .map((c) => {
          const st = COURSE_STATUS_LABELS[c.status] || { label: c.status, cls: "badge-blue" };
          return `
            <a href="khoa-hoc.html?slug=${encodeURIComponent(c.slug)}" class="card card-hover card-pad" style="background:rgba(240,247,255,0.45);">
              <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:8px;">
                <span style="font-size:12px;font-weight:700;color:#1255a6;text-transform:uppercase;">${escapeHtml(c.quarter)}</span>
                <span class="badge ${st.cls}">${escapeHtml(st.label)}</span>
              </div>
              <h3 class="h3-card" style="font-size:16px;">${escapeHtml(c.title)}</h3>
              <p class="text-xs text-muted">${escapeHtml(c.output)}</p>
            </a>`;
        })
        .join("");
    }

    const settings = await loadJson("settings");
    if (settings) {
      document.querySelectorAll("[data-setting]").forEach((el) => {
        const key = el.getAttribute("data-setting");
        if (settings[key]) el.textContent = settings[key];
      });
      const contestLink = document.getElementById("hsv-contest-link");
      if (contestLink && settings.huong_sac_vn_url) {
        contestLink.href = settings.huong_sac_vn_url;
        contestLink.style.display = "inline-flex";
      }
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initHomePage();
    initCoursesPage();
    initCourseDetailPage();
    initBenefitsPage();
    initExpertsPage();
    initExpertDetailPage();
    initProductsPage();
    initProductDetailPage();
    initEnterprisesPage();
    initEnterpriseDetailPage();
    initNewsPage();
    initNewsDetailPage();
    initPartnersAndOtherPages();
  });
})();
