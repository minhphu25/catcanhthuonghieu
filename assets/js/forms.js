(function () {
  const vnPhoneRegex = /^(0|\+84)[0-9]{8,10}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function generateCode() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `CCTH27-${y}${m}${d}-${rand}`;
  }

  function setError(id, msg) {
    const el = document.getElementById(id + "-error");
    if (el) el.textContent = msg || "";
  }

  async function initEnrollmentForm() {
    const form = document.getElementById("enrollment-form");
    if (!form) return;

    const courses = (await window.CCTH.loadJson("courses")) || [];
    const provinceSel = document.getElementById("province");
    const courseSel = document.getElementById("courseSelect");

    if (provinceSel) {
      window.CCTH.PROVINCES.forEach((p) => {
        const opt = document.createElement("option");
        opt.value = p;
        opt.textContent = p;
        provinceSel.appendChild(opt);
      });
    }

    if (courseSel) {
      courses.forEach((c) => {
        const opt = document.createElement("option");
        opt.value = c.slug;
        opt.textContent = `${c.quarter}: ${c.title} (${c.periodLabel})`;
        courseSel.appendChild(opt);
      });
      const consultOpt = document.createElement("option");
      consultOpt.value = "tu-van";
      consultOpt.textContent = "Cần tư vấn lộ trình phù hợp";
      courseSel.appendChild(consultOpt);

      const preCourse = window.CCTH.getParam("course");
      if (preCourse) {
        courseSel.value = preCourse;
      }
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const alertBox = document.getElementById("form-error-alert");
      if (alertBox) alertBox.style.display = "none";

      const honeypot = document.getElementById("websiteConfirm");
      if (honeypot && honeypot.value.trim().length > 0) return;

      const enterpriseName = document.getElementById("enterpriseName").value.trim();
      const businessType = document.getElementById("businessType").value;
      const industry = document.getElementById("industry").value.trim();
      const mainProduct = document.getElementById("mainProduct").value.trim();
      const province = document.getElementById("province").value;
      const ward = document.getElementById("ward").value.trim();
      const contactName = document.getElementById("contactName").value.trim();
      const phone = document.getElementById("phone").value.trim().replace(/[\s.-]/g, "");
      const email = document.getElementById("email").value.trim();
      const courseVal = document.getElementById("courseSelect").value;
      const privacyConsent = document.getElementById("privacyConsent").checked;

      let hasError = false;
      const check = (id, cond, msg) => {
        if (!cond) {
          setError(id, msg);
          hasError = true;
        } else {
          setError(id, "");
        }
      };

      check("enterpriseName", enterpriseName.length >= 2, "Vui lòng nhập tên doanh nghiệp hoặc cơ sở sản xuất.");
      check("businessType", Boolean(businessType), "Vui lòng chọn loại hình hoạt động.");
      check("industry", industry.length >= 2, "Vui lòng nhập ngành hàng hoạt động.");
      check("mainProduct", mainProduct.length >= 2, "Vui lòng nhập sản phẩm chủ lực.");
      check("province", Boolean(province), "Vui lòng chọn Tỉnh/Thành phố.");
      check("ward", ward.length >= 1, "Vui lòng nhập Xã/Phường.");
      check("contactName", contactName.length >= 2, "Vui lòng nhập họ tên người liên hệ.");
      check("phone", vnPhoneRegex.test(phone), "Số điện thoại không hợp lệ (ví dụ: 0912345678).");
      check("email", !email || emailRegex.test(email), "Địa chỉ email không đúng định dạng.");
      check("courseSelect", Boolean(courseVal), "Vui lòng chọn khóa quan tâm hoặc cần tư vấn.");
      check("privacyConsent", privacyConsent, "Bạn cần đồng ý cho phép Nocal xử lý dữ liệu để tiếp nhận hồ sơ.");

      if (hasError) {
        if (alertBox) {
          alertBox.textContent = "Vui lòng kiểm tra và hoàn thiện các trường thông tin bắt buộc.";
          alertBox.style.display = "flex";
        }
        return;
      }

      // Duplicate submission guard via localStorage (10 minutes)
      const storageKey = "ccth27_demo_enrollments";
      let list = [];
      try {
        list = JSON.parse(localStorage.getItem(storageKey) || "[]");
      } catch {
        list = [];
      }

      const tenMinAgo = Date.now() - 10 * 60 * 1000;
      const dup = list.find(
        (x) => x.phone === phone && x.courseVal === courseVal && x.createdAt >= tenMinAgo
      );
      if (dup) {
        if (alertBox) {
          alertBox.textContent = `Số điện thoại này vừa gửi hồ sơ cho lựa chọn tương ứng (Mã hồ sơ: ${dup.code}). Vui lòng thử lại sau ít phút.`;
          alertBox.style.display = "flex";
        }
        return;
      }

      const code = generateCode();
      list.unshift({ code, phone, courseVal, createdAt: Date.now() });
      try {
        localStorage.setItem(storageKey, JSON.stringify(list.slice(0, 20)));
      } catch {
        // ignore storage quota errors
      }

      const formWrap = document.getElementById("enrollment-form-wrap");
      const successWrap = document.getElementById("enrollment-success-wrap");
      const codeEl = document.getElementById("generated-app-code");
      if (codeEl) codeEl.textContent = code;
      if (formWrap) formWrap.style.display = "none";
      if (successWrap) successWrap.style.display = "block";
    });

    const resetBtn = document.getElementById("btn-new-enrollment");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        form.reset();
        document.getElementById("enrollment-success-wrap").style.display = "none";
        document.getElementById("enrollment-form-wrap").style.display = "block";
      });
    }
  }

  function initContactForms() {
    document.querySelectorAll("[data-contact-form]").forEach((form) => {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        const type = form.getAttribute("data-contact-form");
        const errBox = form.querySelector(".contact-error");
        const okBox = form.parentElement.querySelector(".contact-success");

        const fullName = form.querySelector("[name='fullName']").value.trim();
        const phone = form.querySelector("[name='phone']").value.trim().replace(/[\s.-]/g, "");
        const email = form.querySelector("[name='email']").value.trim();
        const subject = form.querySelector("[name='subject']").value.trim();
        const message = form.querySelector("[name='message']").value.trim();
        const honey = form.querySelector("[name='websiteConfirm']").value.trim();

        if (honey) return;

        if (fullName.length < 2 || !vnPhoneRegex.test(phone) || (email && !emailRegex.test(email)) || subject.length < 2 || message.length < 10) {
          if (errBox) {
            errBox.textContent = "Vui lòng nhập đầy đủ họ tên, số điện thoại hợp lệ, tiêu đề và nội dung (tối thiểu 10 ký tự).";
            errBox.style.display = "flex";
          }
          return;
        }

        if (errBox) errBox.style.display = "none";
        form.style.display = "none";
        if (okBox) {
          const msgP = okBox.querySelector(".contact-success-msg");
          if (msgP) {
            msgP.textContent =
              type === "PARTNER_INQUIRY"
                ? "Nocal đã tiếp nhận đề xuất hợp tác của đơn vị. Bộ phận Đối ngoại sẽ liên hệ trao đổi chi tiết."
                : "Nocal đã tiếp nhận thông tin liên hệ của bạn. Bộ phận điều phối sẽ phản hồi trong thời gian sớm nhất.";
          }
          okBox.style.display = "block";
        }
      });
    });

    document.querySelectorAll(".btn-reset-contact").forEach((btn) => {
      btn.addEventListener("click", function () {
        const card = btn.closest(".contact-container");
        const form = card.querySelector("[data-contact-form]");
        const okBox = card.querySelector(".contact-success");
        if (form) {
          form.reset();
          form.style.display = "block";
        }
        if (okBox) okBox.style.display = "none";
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initEnrollmentForm();
    initContactForms();
  });
})();
