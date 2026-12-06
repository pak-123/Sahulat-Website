(function () {
  var BOOKINGS_KEY = "sahulat_bookings";
  var PROVIDERS_CACHE = null;

  var SERVICE_PHOTOS = {
    S001: "/src/assets/images/hero_home_services_1796547274013.jpg",
    S002: "/src/assets/images/service_electrician_karachi_1796552346155.jpg",
    S003: "/src/assets/images/provider_plumber_unbranded_1796552344947.jpg",
    S004: "/src/assets/images/service_cleaning_appliances_1796547276834.jpg",
    S005: "/src/assets/images/service_carpenter_karachi_1796553120948.jpg",
    S006: "/src/assets/images/service_pest_control_karachi_1796553121861.jpg",
    S007: "/src/assets/images/service_health_care_1796547275040.jpg",
    S008: "/src/assets/images/service_lab_test_home_1796553122478.jpg",
    S009: "/src/assets/images/service_physio_karachi_1796553122673.jpg",
    S013: "/src/assets/images/service_bills_digital_1796552346704.jpg",
    S015: "/src/assets/images/service_education_tutoring_1796547275684.jpg",
    S016: "/src/assets/images/service_quran_tutor_1796553122944.jpg",
    S017: "/src/assets/images/service_coding_class_1796553123404.jpg"
  };

  var FEATURED_IDS = [
    "P0052", "P0039", "P0030", "P0136", "P0080", "P0092",
    "P0074", "P0096", "P0126", "P0130",
    "P0129", "P0178", "P0056", "P0040",
    "P0144", "P0083", "P0157"
  ];

  var DEFAULT_BOOKINGS = [
    {
      booking_id: "B001166",
      provider_id: "P0052",
      provider_name: "Asad Raza",
      service_id: "S003",
      service_name: "Plumber",
      category: "Home Services",
      area: "Saddar, Karachi",
      date: "2026-12-08",
      time_slot: "11:00",
      price_display: "PKR 970",
      channel: "App",
      status: "Pending"
    },
    {
      booking_id: "B000182",
      provider_id: "P0144",
      provider_name: "Sadia Zaidi",
      service_id: "S015",
      service_name: "Home Tutor (Math)",
      category: "Education",
      area: "Gulistan-e-Johar, Karachi",
      date: "2026-12-09",
      time_slot: "15:00",
      price_display: "PKR 11,320",
      channel: "App",
      status: "Confirmed"
    },
    {
      booking_id: "B000029",
      provider_id: "P0074",
      provider_name: "Noor Siddiqui",
      service_id: "S007",
      service_name: "GP Consultation",
      category: "Health",
      area: "Gulshan-e-Iqbal, Karachi",
      date: "2026-11-28",
      time_slot: "09:00",
      price_display: "PKR 1,000",
      channel: "Cash on Service",
      status: "Completed"
    },
    {
      booking_id: "B000101",
      provider_id: "P0039",
      provider_name: "Asad Iqbal",
      service_id: "S002",
      service_name: "Electrician",
      category: "Home Services",
      area: "FB Area, Karachi",
      date: "2026-11-24",
      time_slot: "17:00",
      price_display: "PKR 940",
      channel: "App",
      status: "Cancelled"
    }
  ];

  function t(key, fallback) {
    if (window.sahulatGetText) {
      return window.sahulatGetText(key, fallback);
    }
    return fallback;
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatPkr(val) {
    return Number(val || 0).toLocaleString("en-PK");
  }

  function categoryToSlug(cat) {
    if (cat === "Home Services") return "home-services";
    if (cat === "Health") return "health";
    if (cat === "Bills & Top-ups") return "bills-topups";
    if (cat === "Education") return "education";
    return "all";
  }

  function initialsOf(name) {
    var parts = String(name || "S").trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  }

  function formatSlotLabel(slot) {
    var map = {
      "09:00": "09:00 AM",
      "11:00": "11:00 AM",
      "13:00": "01:00 PM",
      "15:00": "03:00 PM",
      "17:00": "05:00 PM",
      "19:00": "07:00 PM"
    };
    return map[slot] || slot;
  }

  function formatDateDisplay(isoDate) {
    if (!isoDate) return "";
    var d = new Date(isoDate + "T00:00:00");
    if (isNaN(d.getTime())) return isoDate;
    return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
  }

  function loadProviders() {
    if (PROVIDERS_CACHE) return Promise.resolve(PROVIDERS_CACHE);
    return fetch("/data/providers.json")
      .then(function (res) {
        if (!res.ok) throw new Error("Failed to load providers");
        return res.json();
      })
      .then(function (data) {
        PROVIDERS_CACHE = Array.isArray(data) ? data : [];
        return PROVIDERS_CACHE;
      });
  }

  function getStoredBookings() {
    try {
      var raw = localStorage.getItem(BOOKINGS_KEY);
      if (raw === null) {
        localStorage.setItem(BOOKINGS_KEY, JSON.stringify(DEFAULT_BOOKINGS));
        return DEFAULT_BOOKINGS.slice();
      }
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return DEFAULT_BOOKINGS.slice();
    }
  }

  function saveStoredBookings(list) {
    try {
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  /* ========================================================================
     1. PROVIDERS MARKETPLACE PAGE (providers.html)
     ======================================================================== */
  function initProvidersPage() {
    var grid = document.getElementById("providers-grid");
    if (!grid) return;

    var areaSelect = document.getElementById("area-filter");
    var serviceSelect = document.getElementById("service-filter");
    var searchInput = document.getElementById("provider-search");
    var countBadge = document.getElementById("provider-count-label");
    var toggleAllWrap = document.getElementById("show-all-wrap");
    var toggleAllBtn = document.getElementById("show-all-btn");
    var resetBtn = document.getElementById("reset-filters-btn");
    var emptyPanel = document.getElementById("providers-empty");

    var radioAll = document.getElementById("filter-all");
    var radioHome = document.getElementById("filter-home");
    var radioHealth = document.getElementById("filter-health");
    var radioBills = document.getElementById("filter-bills");
    var radioEdu = document.getElementById("filter-education");

    var state = {
      category: "all",
      area: "all",
      service: "all",
      query: "",
      showAll: false
    };

    var params = new URLSearchParams(window.location.search);
    var hash = (window.location.hash || "").replace("#", "");
    if (params.get("q")) {
      state.query = params.get("q").trim();
      if (searchInput) searchInput.value = state.query;
    }
    if (params.get("area") && areaSelect) {
      state.area = params.get("area");
      areaSelect.value = state.area;
    }
    if (params.get("service") && serviceSelect) {
      state.service = params.get("service");
      serviceSelect.value = state.service;
    }
    var catParam = params.get("category") || hash;
    if (catParam === "home-services" || catParam === "Home Services") {
      state.category = "home-services";
      if (radioHome) radioHome.checked = true;
    } else if (catParam === "health" || catParam === "Health") {
      state.category = "health";
      if (radioHealth) radioHealth.checked = true;
    } else if (catParam === "bills-topups" || catParam === "Bills & Top-ups") {
      state.category = "bills-topups";
      if (radioBills) radioBills.checked = true;
    } else if (catParam === "education" || catParam === "Education") {
      state.category = "education";
      if (radioEdu) radioEdu.checked = true;
    }

    function renderProviderCard(p) {
      var areas = String(p.areas_served || "").split(";").join(", ");
      var slug = categoryToSlug(p.category);
      var photo = p.verified ? SERVICE_PHOTOS[p.service_id] : null;
      var mediaHtml = "";

      if (photo) {
        mediaHtml =
          '<div class="aspect-[4/3] bg-[#F3F8F4] dark:bg-[#0F202D] overflow-hidden border-b border-[#DCE8DF] dark:border-[#203A4B]">' +
          '<img src="' + escapeHtml(photo) + '" alt="' + escapeHtml(p.provider_name + ", " + p.service_name) + '" class="w-full h-full object-cover object-top" referrerPolicy="no-referrer" />' +
          "</div>";
      } else {
        var tone = slug === "health" || slug === "education" ? "text-[#1D5FA8] dark:text-[#6EB1F7]" : "text-[#1E7A3E] dark:text-[#4ADE80]";
        mediaHtml =
          '<div class="aspect-[4/3] bg-[#F3F8F4] dark:bg-[#0F202D] border-b border-[#DCE8DF] dark:border-[#203A4B] flex flex-col items-center justify-center p-6 text-center">' +
          '<div class="w-16 h-16 rounded-xl bg-white dark:bg-[#132736] border border-[#C3D8C8] dark:border-[#2E5269] flex items-center justify-center ' + tone + ' font-bold text-xl mb-2">' +
          escapeHtml(initialsOf(p.provider_name)) +
          "</div>" +
          '<span class="text-xs font-medium text-[#2B3644] dark:text-[#CBD8E4]">' + escapeHtml(p.service_name) + "</span>" +
          "</div>";
      }

      var verifiedBadge = p.verified
        ? '<span class="inline-flex items-center gap-1 text-xs font-semibold text-[#2E9B4F] dark:text-[#4ADE80] shrink-0 mt-1">' +
          '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />' +
          "</svg>" +
          '<span data-i18n="prov.verified">Verified</span>' +
          "</span>"
        : '<span class="text-xs font-medium text-[#6B7A8C] dark:text-[#94A8BC] shrink-0 mt-1" data-i18n="prov.standard">Standard Listing</span>';

      return (
        '<article class="provider-card surface-card surface-card-interactive overflow-hidden flex flex-col justify-between" data-category="' + escapeHtml(slug) + '">' +
        "<div>" +
        mediaHtml +
        '<div class="p-6">' +
        '<div class="flex items-start justify-between gap-3 mb-2">' +
        '<h2 class="text-lg font-semibold text-[#0F2A4A] dark:text-[#F1F6FA]">' + escapeHtml(p.provider_name) + "</h2>" +
        verifiedBadge +
        "</div>" +
        '<p class="text-sm font-medium text-[#1D5FA8] dark:text-[#6EB1F7] mb-3">' +
        escapeHtml(p.service_name + " · " + p.category) +
        "</p>" +
        '<div class="space-y-1.5 text-sm text-[#2B3644] dark:text-[#CBD8E4]">' +
        '<p><span class="font-medium text-[#0F2A4A] dark:text-[#F1F6FA]" data-i18n="prov.areasKey">Areas:</span> ' + escapeHtml(areas) + "</p>" +
        '<p class="tabular-nums"><span class="font-medium text-[#0F2A4A] dark:text-[#F1F6FA]" data-i18n="prov.ratingKey">Rating:</span> ★ ' +
        escapeHtml(Number(p.rating_avg).toFixed(2)) + " · " + escapeHtml(p.years_experience) + " yrs exp · PKR " +
        escapeHtml(formatPkr(p.min_price_pkr) + " – " + formatPkr(p.max_price_pkr)) +
        "</p>" +
        "</div>" +
        "</div>" +
        "</div>" +
        '<div class="px-6 pb-6 pt-2 flex items-center gap-2.5">' +
        '<a href="provider-profile.html?id=' + encodeURIComponent(p.provider_id) + '" class="btn-outline flex-1 text-sm" data-i18n="prov.viewProfile">View Profile</a>' +
        '<a href="booking.html?provider=' + encodeURIComponent(p.provider_id) + "&service=" + encodeURIComponent(p.service_id) + '" class="btn-primary flex-1 text-sm" data-i18n="prof.bookNow">Book Now</a>' +
        "</div>" +
        "</article>"
      );
    }

    function applyFilters(allProviders) {
      var hasActiveFilter =
        state.category !== "all" ||
        state.area !== "all" ||
        state.service !== "all" ||
        state.query.length > 0;

      var matches = allProviders.filter(function (p) {
        if (state.category !== "all" && categoryToSlug(p.category) !== state.category) {
          return false;
        }
        if (state.service !== "all" && p.service_id !== state.service) {
          return false;
        }
        if (state.area !== "all") {
          var areaList = String(p.areas_served || "").split(";");
          if (areaList.indexOf(state.area) === -1) return false;
        }
        if (state.query.length > 0) {
          var q = state.query.toLowerCase();
          var hay = (
            p.provider_name + " " +
            p.service_name + " " +
            p.category + " " +
            p.areas_served + " " +
            p.service_id + " " +
            p.provider_id
          ).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      var visible = matches;
      if (!hasActiveFilter && !state.showAll) {
        visible = FEATURED_IDS.map(function (id) {
          return allProviders.find(function (p) { return p.provider_id === id; });
        }).filter(Boolean);
      } else {
        visible = matches.slice().sort(function (a, b) {
          return (Number(b.verified) - Number(a.verified)) || (Number(b.rating_avg) - Number(a.rating_avg));
        });
      }

      if (visible.length === 0) {
        grid.innerHTML = "";
        if (emptyPanel) emptyPanel.classList.remove("hidden");
      } else {
        if (emptyPanel) emptyPanel.classList.add("hidden");
        grid.innerHTML = visible.map(renderProviderCard).join("");
      }

      if (countBadge) {
        if (!hasActiveFilter && !state.showAll) {
          countBadge.textContent = "17 featured specialists · " + allProviders.length + " Karachi providers";
        } else {
          countBadge.textContent = "Showing " + visible.length + " of " + allProviders.length + " providers";
        }
      }

      if (toggleAllWrap && toggleAllBtn) {
        if (hasActiveFilter) {
          toggleAllWrap.classList.add("hidden");
        } else {
          toggleAllWrap.classList.remove("hidden");
          toggleAllBtn.textContent = state.showAll
            ? t("prov.showTopBtn", "Show Top 17 (1 Per Service)")
            : t("prov.showAllBtn", "Browse All " + allProviders.length + " Karachi Providers");
        }
      }

      if (window.sahulatRefreshI18n) {
        window.sahulatRefreshI18n();
      }
    }

    loadProviders().then(function (allProviders) {
      var radios = [
        [radioAll, "all"],
        [radioHome, "home-services"],
        [radioHealth, "health"],
        [radioBills, "bills-topups"],
        [radioEdu, "education"]
      ];
      radios.forEach(function (pair) {
        if (!pair[0]) return;
        pair[0].addEventListener("change", function () {
          if (pair[0].checked) {
            state.category = pair[1];
            applyFilters(allProviders);
          }
        });
      });

      if (areaSelect) {
        areaSelect.addEventListener("change", function () {
          state.area = areaSelect.value;
          applyFilters(allProviders);
        });
      }

      if (serviceSelect) {
        serviceSelect.addEventListener("change", function () {
          state.service = serviceSelect.value;
          applyFilters(allProviders);
        });
      }

      if (searchInput) {
        searchInput.addEventListener("input", function () {
          state.query = searchInput.value.trim();
          applyFilters(allProviders);
        });
      }

      if (toggleAllBtn) {
        toggleAllBtn.addEventListener("click", function () {
          state.showAll = !state.showAll;
          applyFilters(allProviders);
        });
      }

      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          state.category = "all";
          state.area = "all";
          state.service = "all";
          state.query = "";
          state.showAll = false;
          if (radioAll) radioAll.checked = true;
          if (areaSelect) areaSelect.value = "all";
          if (serviceSelect) serviceSelect.value = "all";
          if (searchInput) searchInput.value = "";
          applyFilters(allProviders);
        });
      }

      applyFilters(allProviders);
    });
  }

  /* ========================================================================
     2. PROVIDER PROFILE PAGE (provider-profile.html)
     ======================================================================== */
  function initProfilePage() {
    var root = document.getElementById("profile-page-root");
    if (!root) return;

    var params = new URLSearchParams(window.location.search);
    var requestedId = params.get("id");
    if (!requestedId || requestedId === "P0052") {
      return;
    }

    loadProviders().then(function (allProviders) {
      var p = allProviders.find(function (item) {
        return item.provider_id === requestedId;
      });
      if (!p) return;

      document.title = p.provider_name + " — Provider Profile | Sahulat";

      var elBreadcrumb = document.getElementById("prof-breadcrumb");
      var elName = document.getElementById("prof-name");
      var elBadge = document.getElementById("prof-verified-badge");
      var elRole = document.getElementById("prof-role");
      var elExp = document.getElementById("prof-exp");
      var elRating = document.getElementById("prof-rating");
      var elPrice = document.getElementById("prof-price");
      var elJoined = document.getElementById("prof-joined");
      var elAbout = document.getElementById("prof-about");
      var elAreas = document.getElementById("prof-areas-grid");
      var elImg = document.getElementById("prof-avatar-img");
      var elSummaryTitle = document.getElementById("prof-summary-title");
      var elSummaryMin = document.getElementById("prof-summary-min");
      var elSummaryRange = document.getElementById("prof-summary-range");
      var elBookBtn = document.getElementById("prof-book-btn");

      if (elBreadcrumb) elBreadcrumb.textContent = p.provider_name;
      if (elName) elName.textContent = p.provider_name;
      if (elRole) elRole.textContent = p.category + " · " + p.service_name;
      if (elExp) elExp.textContent = p.years_experience + " Years";
      if (elRating) elRating.textContent = "★ " + Number(p.rating_avg).toFixed(2);
      if (elPrice) elPrice.textContent = "PKR " + formatPkr(p.min_price_pkr) + " – " + formatPkr(p.max_price_pkr);
      if (elJoined) elJoined.textContent = formatDateDisplay(p.joined_date);
      if (elSummaryTitle) elSummaryTitle.textContent = "Schedule " + p.provider_name;
      if (elSummaryMin) elSummaryMin.textContent = "PKR " + formatPkr(p.min_price_pkr);
      if (elSummaryRange) elSummaryRange.textContent = "PKR " + formatPkr(p.min_price_pkr) + " – " + formatPkr(p.max_price_pkr);
      if (elBookBtn) {
        elBookBtn.href = "booking.html?provider=" + encodeURIComponent(p.provider_id) + "&service=" + encodeURIComponent(p.service_id);
      }

      if (elBadge) {
        if (p.verified) {
          elBadge.innerHTML =
            '<svg class="w-4 h-4 text-[#2E9B4F] dark:text-[#4ADE80]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>' +
            '<span data-i18n="prof.verifiedBadge">Verified Provider</span>';
        } else {
          elBadge.className = "inline-flex items-center gap-1.5 text-xs font-medium text-[#5B6B7C] dark:text-[#94A8BC] bg-[#F4F6F8] dark:bg-[#1D2C3A] border border-[#DCE2E8] dark:border-[#33485C] px-2.5 py-1 rounded-lg";
          elBadge.innerHTML = '<span data-i18n="prov.standard">Standard Listing</span>';
        }
      }

      if (elAbout) {
        elAbout.textContent =
          p.provider_name +
          " is a Karachi " +
          p.service_name.toLowerCase() +
          " specialist with " +
          p.years_experience +
          " years of experience serving local households. Final service quotes are confirmed transparently before work begins.";
      }

      if (elAreas) {
        var areas = String(p.areas_served || "").split(";").filter(Boolean);
        elAreas.innerHTML = areas
          .map(function (a) {
            return '<div class="bg-[#F3F8F4] dark:bg-[#0F202D] border border-[#DCE8DF] dark:border-[#203A4B] rounded-lg px-3.5 py-2.5 font-medium text-[#0F2A4A] dark:text-[#F1F6FA]">' + escapeHtml(a) + "</div>";
          })
          .join("");
      }

      if (elImg) {
        var photo = SERVICE_PHOTOS[p.service_id];
        if (photo) {
          elImg.src = photo;
          elImg.alt = p.provider_name + ", " + p.service_name;
        }
      }

      if (window.sahulatRefreshI18n) {
        window.sahulatRefreshI18n();
      }
    });
  }

  /* ========================================================================
     3. BOOKING PAGE (booking.html)
     ======================================================================== */
  function initBookingPage() {
    var form = document.getElementById("sahulat-booking-form");
    if (!form) return;

    var params = new URLSearchParams(window.location.search);
    var requestedProviderId = params.get("provider") || "P0052";
    var requestedServiceId = params.get("service") || "";

    var serviceSelect = document.getElementById("service-type");
    var areaSelect = document.getElementById("service-area");
    var dateInput = document.getElementById("preferred-date");
    var slotSelect = document.getElementById("time-slot");
    var nameInput = document.getElementById("full-name");
    var phoneInput = document.getElementById("phone-number");
    var notesInput = document.getElementById("additional-notes");

    var refName = document.getElementById("booking-ref-name");
    var refRole = document.getElementById("booking-ref-role");
    var refMeta = document.getElementById("booking-ref-meta");
    var refImg = document.getElementById("booking-ref-img");

    var selectedProvider = {
      provider_id: "P0052",
      provider_name: "Asad Raza",
      service_id: "S003",
      service_name: "Plumber",
      category: "Home Services",
      min_price_pkr: 700,
      max_price_pkr: 2800
    };

    if (requestedServiceId && serviceSelect) {
      serviceSelect.value = requestedServiceId;
    }

    loadProviders().then(function (allProviders) {
      var match = null;
      if (params.get("provider")) {
        match = allProviders.find(function (p) { return p.provider_id === requestedProviderId; });
      } else if (requestedServiceId) {
        match = allProviders
          .filter(function (p) { return p.service_id === requestedServiceId; })
          .sort(function (a, b) { return (Number(b.verified) - Number(a.verified)) || (b.rating_avg - a.rating_avg); })[0];
      }

      if (match) {
        selectedProvider = match;
        if (serviceSelect && !serviceSelect.value) {
          serviceSelect.value = match.service_id;
        }
        if (refName) refName.textContent = match.provider_name;
        if (refRole) refRole.textContent = match.service_name + " · " + match.category;
        if (refMeta) {
          refMeta.textContent =
            "PKR " + formatPkr(match.min_price_pkr) + " – " + formatPkr(match.max_price_pkr) +
            " · ★ " + Number(match.rating_avg).toFixed(2) + " · " + match.years_experience + " yrs exp";
        }
        if (refImg && SERVICE_PHOTOS[match.service_id]) {
          refImg.src = SERVICE_PHOTOS[match.service_id];
          refImg.alt = match.provider_name;
        }
      }
    });

    if (serviceSelect) {
      serviceSelect.addEventListener("change", function () {
        var opt = serviceSelect.options[serviceSelect.selectedIndex];
        if (!opt || !opt.value) return;
        loadProviders().then(function (allProviders) {
          var best = allProviders
            .filter(function (p) { return p.service_id === opt.value; })
            .sort(function (a, b) { return (Number(b.verified) - Number(a.verified)) || (b.rating_avg - a.rating_avg); })[0];
          if (best) {
            selectedProvider = best;
            if (refName) refName.textContent = best.provider_name;
            if (refRole) refRole.textContent = best.service_name + " · " + best.category;
            if (refMeta) {
              refMeta.textContent =
                "PKR " + formatPkr(best.min_price_pkr) + " – " + formatPkr(best.max_price_pkr) +
                " · ★ " + Number(best.rating_avg).toFixed(2) + " · " + best.years_experience + " yrs exp";
            }
            if (refImg && SERVICE_PHOTOS[best.service_id]) {
              refImg.src = SERVICE_PHOTOS[best.service_id];
              refImg.alt = best.provider_name;
            }
          }
        });
      });
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var serviceText = serviceSelect && serviceSelect.selectedIndex >= 0
        ? serviceSelect.options[serviceSelect.selectedIndex].text.split(" · ")[0].split(" (")[0]
        : selectedProvider.service_name;

      var newBooking = {
        booking_id: "B" + String(Math.floor(100000 + Math.random() * 899999)),
        provider_id: selectedProvider.provider_id,
        provider_name: selectedProvider.provider_name,
        service_id: serviceSelect ? serviceSelect.value : selectedProvider.service_id,
        service_name: serviceText,
        category: selectedProvider.category,
        area: (areaSelect ? areaSelect.value : "Karachi") + ", Karachi",
        date: dateInput ? dateInput.value : "2026-12-08",
        time_slot: slotSelect ? slotSelect.value : "11:00",
        price_display: "PKR " + formatPkr(selectedProvider.min_price_pkr) + " – " + formatPkr(selectedProvider.max_price_pkr),
        channel: "Web",
        customer_name: nameInput ? nameInput.value.trim() : "",
        customer_phone: phoneInput ? phoneInput.value.trim() : "",
        notes: notesInput ? notesInput.value.trim() : "",
        status: "Pending"
      };

      var list = getStoredBookings();
      list.unshift(newBooking);
      saveStoredBookings(list);

      var theme = window.sahulatGetSwalTheme ? window.sahulatGetSwalTheme() : {};
      if (window.Swal) {
        Swal.fire({
          icon: "success",
          title: t("swal.bookSuccessTitle", "Booking Request Saved"),
          text:
            t(
              "swal.bookSuccessText",
              "Your booking (#" + newBooking.booking_id + ") with " + newBooking.provider_name + " is saved under My Bookings."
            ),
          showCancelButton: true,
          confirmButtonText: t("swal.viewBookings", "View My Bookings"),
          cancelButtonText: t("swal.bookDone", "Done"),
          confirmButtonColor: "#1E7A3E",
          cancelButtonColor: "#1D5FA8",
          background: theme.background,
          color: theme.color
        }).then(function (result) {
          if (result.isConfirmed) {
            window.location.href = "my-bookings.html";
          } else {
            form.reset();
          }
        });
      }
    });
  }

  /* ========================================================================
     4. MY BOOKINGS PAGE (my-bookings.html)
     ======================================================================== */
  function initMyBookingsPage() {
    var listEl = document.getElementById("bookings-list");
    if (!listEl) return;

    var emptyEl = document.getElementById("bookings-empty-state");
    var clearBtn = document.getElementById("clear-bookings-btn");
    var restoreBtn = document.getElementById("restore-bookings-btn");
    var filterButtons = document.querySelectorAll("[data-booking-filter]");
    var activeFilter = "All";

    function statusChipHtml(status) {
      if (status === "Confirmed") {
        return (
          '<span class="status-chip status-confirmed">' +
          '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>' +
          '<span data-i18n="myb.statusConfirmed">Confirmed</span></span>'
        );
      }
      if (status === "Completed") {
        return (
          '<span class="status-chip status-completed">' +
          '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<polyline points="20 6 9 17 4 12" /></svg>' +
          '<span data-i18n="myb.statusCompleted">Completed</span></span>'
        );
      }
      if (status === "Cancelled") {
        return (
          '<span class="status-chip status-cancelled">' +
          '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<circle cx="12" cy="12" r="10" /><line x1="15" y1="9" x2="9" y2="15" /><line x1="9" y1="9" x2="15" y2="15" /></svg>' +
          '<span data-i18n="myb.statusCancelled">Cancelled</span></span>'
        );
      }
      return (
        '<span class="status-chip status-pending">' +
        '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>' +
        '<span data-i18n="myb.statusPending">Pending</span></span>'
      );
    }

    function renderBookings() {
      var all = getStoredBookings();
      var visible = activeFilter === "All"
        ? all
        : all.filter(function (b) { return b.status === activeFilter; });

      if (visible.length === 0) {
        listEl.innerHTML = "";
        listEl.classList.add("hidden");
        if (emptyEl) emptyEl.classList.remove("hidden");
      } else {
        listEl.classList.remove("hidden");
        if (emptyEl) emptyEl.classList.add("hidden");

        listEl.innerHTML = visible.map(function (b) {
          var canCancel = b.status === "Pending" || b.status === "Confirmed";
          var secondBtn = canCancel
            ? '<button type="button" data-cancel-booking="' + escapeHtml(b.booking_id) + '" class="btn-outline text-xs flex-1 min-h-[2.5rem]" data-i18n="myb.cancelBtn">Cancel Booking</button>'
            : '<a href="booking.html?provider=' + encodeURIComponent(b.provider_id) + "&service=" + encodeURIComponent(b.service_id) + '" class="btn-primary text-xs flex-1 min-h-[2.5rem]" data-i18n="myb.bookAgain">Book Again</a>';

          return (
            '<article class="surface-card p-6 flex flex-col justify-between gap-5">' +
            "<div>" +
            '<div class="flex items-start justify-between gap-3 mb-4">' +
            "<div>" +
            '<p class="text-xs text-[#6B7A8C] dark:text-[#94A8BC] tabular-nums mb-1">Booking #' + escapeHtml(b.booking_id) + " · " + escapeHtml(b.price_display) + "</p>" +
            '<h2 class="text-lg font-bold text-[#0F2A4A] dark:text-[#F1F6FA]">' + escapeHtml(b.provider_name) + "</h2>" +
            '<p class="text-sm font-medium text-[#1D5FA8] dark:text-[#6EB1F7]">' + escapeHtml(b.service_name + " · " + b.category) + "</p>" +
            "</div>" +
            statusChipHtml(b.status) +
            "</div>" +
            '<dl class="grid grid-cols-2 gap-3 pt-4 border-t border-[#DCE8DF] dark:border-[#203A4B] text-sm">' +
            "<div>" +
            '<dt class="text-xs text-[#6B7A8C] dark:text-[#94A8BC]" data-i18n="myb.dateKey">Date</dt>' +
            '<dd class="font-medium text-[#0F2A4A] dark:text-[#F1F6FA] tabular-nums">' + escapeHtml(formatDateDisplay(b.date)) + "</dd>" +
            "</div>" +
            "<div>" +
            '<dt class="text-xs text-[#6B7A8C] dark:text-[#94A8BC]" data-i18n="myb.slotKey">Time Slot</dt>' +
            '<dd class="font-medium text-[#0F2A4A] dark:text-[#F1F6FA] tabular-nums" dir="ltr">' + escapeHtml(formatSlotLabel(b.time_slot)) + "</dd>" +
            "</div>" +
            '<div class="col-span-2">' +
            '<dt class="text-xs text-[#6B7A8C] dark:text-[#94A8BC]" data-i18n="myb.areaKey">Area</dt>' +
            '<dd class="font-medium text-[#0F2A4A] dark:text-[#F1F6FA]">' + escapeHtml(b.area) + "</dd>" +
            "</div>" +
            "</dl>" +
            "</div>" +
            '<div class="flex items-center gap-3 pt-2">' +
            '<a href="provider-profile.html?id=' + encodeURIComponent(b.provider_id) + '" class="btn-outline text-xs flex-1 min-h-[2.5rem]" data-i18n="myb.viewProvider">View Provider</a>' +
            secondBtn +
            "</div>" +
            "</article>"
          );
        }).join("");

        if (window.sahulatRefreshI18n) {
          window.sahulatRefreshI18n();
        }
      }
    }

    listEl.addEventListener("click", function (event) {
      var btn = event.target.closest("[data-cancel-booking]");
      if (!btn) return;
      var id = btn.getAttribute("data-cancel-booking");
      var list = getStoredBookings().map(function (b) {
        if (b.booking_id === id) {
          b.status = "Cancelled";
        }
        return b;
      });
      saveStoredBookings(list);
      renderBookings();

      var theme = window.sahulatGetSwalTheme ? window.sahulatGetSwalTheme() : {};
      if (window.Swal) {
        Swal.fire({
          icon: "info",
          title: t("swal.cancelTitle", "Booking #" + id + " Cancelled"),
          text: t("swal.cancelText", "Your booking status has been updated in Saved Bookings."),
          confirmButtonText: t("swal.statusClose", "Close"),
          confirmButtonColor: "#1D5FA8",
          background: theme.background,
          color: theme.color
        });
      }
    });

    for (var i = 0; i < filterButtons.length; i++) {
      filterButtons[i].addEventListener("click", function () {
        activeFilter = this.getAttribute("data-booking-filter");
        for (var j = 0; j < filterButtons.length; j++) {
          var isSelected = filterButtons[j] === this;
          filterButtons[j].setAttribute("aria-pressed", isSelected ? "true" : "false");
          filterButtons[j].classList.toggle("bg-[#1E7A3E]", isSelected);
          filterButtons[j].classList.toggle("text-white", isSelected);
          filterButtons[j].classList.toggle("border-[#1E7A3E]", isSelected);
        }
        renderBookings();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        saveStoredBookings([]);
        renderBookings();
      });
    }

    if (restoreBtn) {
      restoreBtn.addEventListener("click", function () {
        saveStoredBookings(DEFAULT_BOOKINGS.slice());
        activeFilter = "All";
        renderBookings();
      });
    }

    renderBookings();
  }

  function init() {
    initProvidersPage();
    initProfilePage();
    initBookingPage();
    initMyBookingsPage();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
