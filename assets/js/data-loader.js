(function () {
  const CACHE = {};

  async function loadJson(name) {
    if (CACHE[name]) return CACHE[name];

    // If served over HTTP/HTTPS, try fetching assets/data/<name>.json first
    if (window.location.protocol !== "file:") {
      try {
        const res = await fetch("assets/data/" + name + ".json", {
          cache: "no-store",
        });
        if (res.ok) {
          const data = await res.json();
          CACHE[name] = data;
          return data;
        }
      } catch (e) {
        // Fallback to offline store below
      }
    }

    if (window.CCTH_DATA && window.CCTH_DATA[name]) {
      CACHE[name] = window.CCTH_DATA[name];
      return CACHE[name];
    }
    return null;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getParam(key) {
    return new URLSearchParams(window.location.search).get(key) || "";
  }

  function formatDateVi(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (isNaN(d.getTime())) return iso;
    return d.toLocaleDateString("vi-VN");
  }

  window.CCTH = {
    loadJson,
    escapeHtml,
    getParam,
    formatDateVi,
    PROVINCES: [
      "Thành phố Hà Nội",
      "Thành phố Hồ Chí Minh",
      "Thành phố Hải Phòng",
      "Thành phố Đà Nẵng",
      "Thành phố Cần Thơ",
      "Thành phố Huế",
      "Tỉnh An Giang",
      "Tỉnh Bắc Ninh",
      "Tỉnh Cà Mau",
      "Tỉnh Cao Bằng",
      "Tỉnh Đắk Lắk",
      "Tỉnh Điện Biên",
      "Tỉnh Đồng Nai",
      "Tỉnh Đồng Tháp",
      "Tỉnh Gia Lai",
      "Tỉnh Hà Tĩnh",
      "Tỉnh Hưng Yên",
      "Tỉnh Khánh Hòa",
      "Tỉnh Lai Châu",
      "Tỉnh Lâm Đồng",
      "Tỉnh Lạng Sơn",
      "Tỉnh Lào Cai",
      "Tỉnh Nghệ An",
      "Tỉnh Ninh Bình",
      "Tỉnh Phú Thọ",
      "Tỉnh Quảng Ngãi",
      "Tỉnh Quảng Ninh",
      "Tỉnh Quảng Trị",
      "Tỉnh Sơn La",
      "Tỉnh Tây Ninh",
      "Tỉnh Thái Nguyên",
      "Tỉnh Thanh Hóa",
      "Tỉnh Tuyên Quang",
      "Tỉnh Vĩnh Long",
    ],
    PRODUCT_CATEGORIES: [
      "Nông sản & Thực phẩm chế biến",
      "Trà, Cà phê & Đồ uống",
      "Thủ công mỹ nghệ & Làng nghề",
      "Dược liệu & Chăm sóc sức khỏe",
      "Đặc sản địa phương & OCOP",
      "Thời trang, Dệt may & Khác",
    ],
    BENEFIT_CATEGORIES: [
      "Đào tạo và coaching",
      "Tư vấn hồ sơ và nội dung",
      "Giới thiệu sản phẩm và Nocal Mall",
      "PR báo chí",
      "Quảng cáo số, OOH và DOOH",
      "Kết nối chuyên gia, phân phối và sáng tạo",
      "Đánh giá và hỗ trợ sau khóa",
    ],
    NEWS_CATEGORIES: [
      "Tin chương trình",
      "Kiến thức thương hiệu",
      "Câu chuyện thương hiệu",
      "Sản phẩm địa phương",
    ],
    PARTNER_TYPES: [
      "Đơn vị đồng hành",
      "Đối tác truyền thông",
      "Đối tác chuyên môn",
      "Đối tác quảng cáo",
      "Đối tác phân phối",
      "Đối tác địa phương",
    ],
    COURSE_STATUS_LABELS: {
      RECRUITING: { label: "Đang tuyển", cls: "badge-green" },
      UPCOMING: { label: "Sắp mở", cls: "badge-blue" },
      CLOSED: { label: "Đã đóng", cls: "badge-gray" },
      COMPLETED: { label: "Đã hoàn thành", cls: "badge-amber" },
    },
  };
})();
