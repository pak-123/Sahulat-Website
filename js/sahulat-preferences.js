(function () {
  var THEME_KEY = "sahulat_theme";
  var LANG_KEY = "sahulat_lang";

  var URDU_STRINGS = {
    // Global Brand & Header
    "brand.name": "سہولت",
    "brand.tagline": "روزمرہ خدمات کے لیے ایک ایپ",
    "nav.home": "ہوم",
    "nav.explore": "سروسز دیکھیں",
    "nav.bookings": "میری بکنگز",
    "nav.contact": "رابطہ",
    "nav.bookCta": "سروس بک کریں",
    "toggle.langLabel": "EN",
    "toggle.themeDark": "ڈارک",
    "toggle.themeLight": "لائٹ",

    // Global Footer
    "footer.desc": "کراچی کے گھرانوں کے لیے روزمرہ خدمات کی ایک ایپ — گھریلو مرمت، صحت، یوٹیلیٹی بلز اور ہوم ٹیوشن۔",
    "footer.payments": "قابلِ قبول ادائیگی: راست · جاز کیش · ایزی پیسہ · کارڈ · کیش",
    "footer.navTitle": "پلیٹ فارم",
    "footer.navProfile": "نمایاں ماہر",
    "footer.catTitle": "سروسز",
    "footer.citiesTitle": "کراچی معاونت",
    "footer.citiesBody": "کراچی کے 12 علاقے · 17 سروسز",
    "footer.hours": "ہیومن سپورٹ: صبح 9:00 تا رات 9:00",
    "footer.copy": "© 2026 سہولت۔ جملہ حقوق محفوظ ہیں۔",
    "footer.built": "روزمرہ خدمات کے لیے ایک ایپ · کراچی",

    // Categories (Shared)
    "cat.home": "ہوم سروسز",
    "cat.health": "صحت",
    "cat.bills": "بلز اور ٹاپ اپس",
    "cat.education": "تعلیم",
    "cat.browse": "فراہم کنندگان دیکھیں",

    // Landing Page (index.html)
    "hero.kicker": "کراچی کی روزمرہ گھریلو خدمات",
    "hero.title": "روزمرہ خدمات، اب نہایت آسان۔",
    "hero.titleGreen": "روزمرہ خدمات،",
    "hero.titleBlue": "اب نہایت آسان۔",
    "hero.desc": "شفاف روپے نرخ نامے کے ساتھ کراچی بھر میں تصدیق شدہ ماہرین، ڈاکٹرز، بل معاونین اور ٹیوٹرز بک کریں۔",
    "hero.searchPlaceholder": "الیکٹریشن، اے سی مرمت، ڈاکٹر، لیب ٹیسٹ یا علاقہ تلاش کریں...",
    "hero.searchBtn": "تلاش کریں",
    "hero.popularLabel": "مقبول:",
    "hero.exploreCta": "سروسز دیکھیں",
    "hero.featuredLink": "نمایاں ٹیکنیشن دیکھیں ←",
    "hero.stat1": "تصدیق شدہ ماہرین",
    "hero.stat2": "روزمرہ سروسز",
    "hero.stat3": "کراچی کے علاقے",
    "hero.trust1": "شناختی کارڈ تصدیق شدہ افراد",
    "hero.trust2": "پیشگی شفاف روپے (PKR) نرخ",
    "hero.trust3": "کراچی کے 12 علاقے · 180 فراہم کنندگان",

    "cats.kicker": "بنیادی سروس اقسام",
    "cats.title": "ہر گھر کے لیے چار ضروری خدمات",
    "cats.titleGreen": "ہر گھر کے لیے",
    "cats.titleBlue": "چار بنیادی خدمات",
    "cats.subtitle": "پیشگی روپے ریٹس اور تصدیق شدہ مقامی ماہرین دیکھنے کے لیے زمرہ منتخب کریں۔",
    "cats.homeDesc": "اے سی مرمت، الیکٹریکل وائرنگ، پلمبنگ، ڈیپ کلیننگ، کارپینٹری اور پیسٹ کنٹرول۔",
    "cats.healthDesc": "گھر پر ڈاکٹر کنسلٹیشن، لیب سیمپلنگ، فزیوتھراپی اور ڈینٹل کیئر۔",
    "cats.billsDesc": "بجلی، گیس، براڈبینڈ انٹرنیٹ بل اور موبائل پری پیڈ ٹاپ اپ معاونت۔",
    "cats.eduDesc": "تجربہ کار ہوم ریاضی ٹیوٹرز، تجوید و قرآن معلمین اور ابتدائی کوڈنگ مینٹورز۔",
    "cats.allTitle": "تمام 17 روزمرہ سروسز اور روپے نرخ نامہ",
    "cats.allTitleBlue": "مکمل 17 سروسز",
    "cats.allTitleGreen": "اور روپے نرخ نامہ",
    "cats.allSubtitle": "اپنے محلے کے تصدیق شدہ ماہرین دیکھنے کے لیے کسی بھی سروس پر کلک کریں۔",
    "cats.allBtn": "مارکیٹ پلیس میں تمام 17 دیکھیں",

    "why.kicker": "گھرانے سہولت پر اعتماد کیوں کرتے ہیں",
    "why.title": "بغیر بے جا فون کالز کے قابلِ اعتماد ماہرین",
    "why.titleGreen": "تصدیق شدہ ماہرین،",
    "why.titleBlue": "شفاف روپے نرخ نامہ",
    "why.desc": "بکنگ سے پہلے شناختی کارڈ تصدیق، علاقے کی کوریج اور واضح نرخ دیکھیں۔",
    "why.p1Title": "شناختی کارڈ تصدیق شدہ تحفظ",
    "why.p1Desc": "تمام ماہرین کی شناختی جانچ مکمل ہوتی ہے۔ دستیابی پر خاتون ماہر کی درخواست بھی ممکن ہے۔",
    "why.p2Title": "صرف منظور شدہ حتمی نرخ",
    "why.p2Desc": "پیشگی روپے کی حد واضح درج ہوتی ہے اور کام سے قبل حتمی تخمینہ طے کیا جاتا ہے۔",
    "why.p3Title": "2 گھنٹے پہلے مفت منسوخی",
    "why.p3Desc": "صبح 09:00 سے شام 07:00 تک سلاٹس بک کریں اور 2 گھنٹے پہلے تک مفت تبدیلی کریں۔",
    "why.p4Title": "راست، والٹس اور ریفنڈ تحفظ",
    "why.p4Desc": "راست، جاز کیش، ایزی پیسہ، کارڈ یا کیش سے ادائیگی — 60 منٹ تاخیر پر مکمل ریفنڈ۔",

    "how.kicker": "طریقہ کار",
    "how.title": "تلاش سے سروس تک تین آسان مراحل",
    "how.titleBlue": "تلاش سے سروس تک",
    "how.titleGreen": "صرف تین مراحل",
    "how.s1Title": "سروس اور علاقہ منتخب کریں",
    "how.s1Desc": "اپنے کراچی محلے میں دستیاب تمام 17 سروسز کے ماہرین فلٹر کریں۔",
    "how.s2Title": "پروفائل اور ریٹس چیک کریں",
    "how.s2Desc": "بکنگ سے پہلے تجربہ، تصدیق، ریٹنگز اور پیشگی فیس کی حد دیکھیں۔",
    "how.s3Title": "بک کریں اور لائیو ٹریک کریں",
    "how.s3Desc": "اپنی تاریخ اور وقت منتخب کر کے تمام وزٹس میری بکنگز میں دیکھیں۔",

    "cta.title": "قابلِ اعتماد وزٹ شیڈول کرنے کے لیے تیار ہیں؟",
    "cta.titleGreen": "قابلِ اعتماد وزٹ",
    "cta.titleBlue": "شیڈول کرنے کے لیے تیار ہیں؟",
    "cta.desc": "تصدیق شدہ مقامی ماہرین دیکھیں یا ایک منٹ میں سروس کی درخواست جمع کریں۔",
    "cta.bookBtn": "سروس بک کریں",
    "cta.browseBtn": "فراہم کنندگان دیکھیں",
    "cta.supportTitle": "گھریلو معاونت ڈیسک",
    "cta.emailLabel": "ای میل:",
    "cta.phoneLabel": "ہیلپ لائن:",
    "cta.hoursLabel": "اوقات:",
    "cta.hoursVal": "ہیومن سپورٹ صبح 9:00 تا رات 9:00 · اے آئی 24/7",

    // Providers Page (providers.html)
    "prov.kicker": "سروس مارکیٹ پلیس",
    "prov.title": "تصدیق شدہ سروس فراہم کنندگان",
    "prov.subtitle": "کراچی کی تمام 17 سہولت سروسز میں مقامی ماہرین دیکھیں۔ زمرے، سروس، علاقے یا نام کے ذریعے تلاش کریں۔",
    "prov.countLabel": "تمام 17 سروسز · کراچی کے 180 فراہم کنندگان",
    "prov.filterCatLabel": "زمرے کے مطابق فلٹر",
    "prov.filterAll": "تمام سروسز (17)",
    "prov.searchLabel": "تلاش کریں",
    "prov.searchPlaceholder": "نام، سروس یا کراچی کا علاقہ...",
    "prov.serviceLabel": "سروس",
    "prov.serviceAll": "تمام 17 سروسز",
    "prov.areaLabel": "کراچی کا علاقہ",
    "prov.areaAll": "کراچی کے تمام 12 علاقے",
    "prov.verified": "تصدیق شدہ",
    "prov.standard": "معیاری لسٹنگ",
    "prov.areasKey": "علاقے:",
    "prov.ratingKey": "ریٹنگ:",
    "prov.viewProfile": "پروفائل دیکھیں",
    "prov.emptyTitle": "کوئی متعلقہ فراہم کنندہ نہیں ملا",
    "prov.emptyDesc": "تلاش کے الفاظ صاف کریں یا کراچی کے تمام علاقوں کا انتخاب کریں۔",
    "prov.resetBtn": "فلٹرز ری سیٹ کریں",
    "prov.showAllBtn": "کراچی کے تمام 180 فراہم کنندگان دیکھیں",
    "prov.showTopBtn": "نمایاں 17 ماہرین دکھائیں",

    // Provider Profile Page (provider-profile.html)
    "prof.breadcrumbCurrent": "اسد رضا",
    "prof.name": "اسد رضا",
    "prof.verifiedBadge": "تصدیق شدہ ماہر",
    "prof.role": "ہوم سروسز · پلمبر",
    "prof.expLabel": "تجربہ",
    "prof.expVal": "14 سال",
    "prof.ratingLabel": "اوسط ریٹنگ",
    "prof.priceLabel": "متوقع نرخ",
    "prof.availLabel": "شمولیت سہولت",
    "prof.availVal": "23 فروری 2025",
    "prof.aboutTitle": "اس ماہر کے بارے میں",
    "prof.aboutDesc": "اسد رضا کراچی کے شناختی کارڈ تصدیق شدہ پلمبنگ ماہر ہیں جن کے پاس مقامی گھرانوں کی خدمت کا 14 سالہ عملی تجربہ ہے۔ وہ کام شروع کرنے سے پہلے حتمی نرخ کی تصدیق کرتے ہیں اور منظور شدہ تخمینے سے زیادہ چارج نہیں کرتے۔",
    "prof.areasTitle": "کراچی میں سروس کے علاقے",
    "prof.slotsTitle": "دستیاب ٹائم سلاٹس (06 تا 08 دسمبر 2026)",
    "prof.ratesTitle": "سہولت ہوم سروسز نرخ نامہ (PKR)",
    "prof.thTask": "سروس کا نام",
    "prof.thDuration": "زمرہ",
    "prof.thFee": "فیس کی حد (PKR)",
    "prof.reviewsTitle": "تصدیق شدہ صارفین کی آراء",
    "prof.reviewsNote": "مکمل شدہ گھریلو وزٹس",
    "prof.summaryKicker": "بکنگ کا خلاصہ",
    "prof.summaryTitle": "اسد رضا کو شیڈول کریں",
    "prof.baseLabel": "کم از کم وزٹ رینج",
    "prof.rangeLabel": "سروس نرخ کی حد",
    "prof.hoursLabel": "سروس اوقات",
    "prof.bookNow": "ابھی بک کریں",
    "prof.compareBtn": "دیگر ماہرین دیکھیں",
    "prof.otherTitle": "کراچی کے دیگر نمایاں فراہم کنندگان",

    // Booking Page (booking.html)
    "book.kicker": "اپائنٹمنٹ کی درخواست",
    "book.title": "سروس بک کریں",
    "book.subtitle": "اپنی مطلوبہ سروس، کراچی کا علاقہ، تاریخ اور آمد کا وقت منتخب کریں۔ جمع کردہ درخواستیں براہِ راست میری بکنگز میں محفوظ ہو جاتی ہیں۔",
    "book.formTitle": "صارف اور وقت کی تفصیلات",
    "book.requiredNote": "* والے خانے لازمی ہیں",
    "book.nameLabel": "مکمل نام",
    "book.namePlaceholder": "مثلاً، زینب طارق",
    "book.nameError": "براہ کرم اپنا مکمل نام درج کریں (کم از کم 3 حروف)۔",
    "book.nameValid": "درست ہے۔",
    "book.phoneLabel": "فون نمبر",
    "book.phonePlaceholder": "مثلاً، 0300-1234567",
    "book.phoneHint": "پاکستانی موبائل فارمیٹ: 03XX-XXXXXXX (11 ہندسے)۔",
    "book.phoneError": "درست 11 ہندسوں کا موبائل نمبر 03XX-XXXXXXX درج کریں۔",
    "book.phoneValid": "درست پاکستانی موبائل نمبر۔",
    "book.serviceLabel": "مطلوبہ سروس",
    "book.serviceDefault": "سہولت کی تمام 17 سروسز میں سے منتخب کریں...",
    "book.serviceError": "براہ کرم کوئی سروس منتخب کریں۔",
    "book.serviceValid": "سروس منتخب ہو گئی۔",
    "book.areaLabel": "علاقہ / محلہ",
    "book.areaDefault": "اپنا کراچی کا علاقہ منتخب کریں...",
    "book.areaError": "براہ کرم اپنا علاقہ منتخب کریں۔",
    "book.areaValid": "علاقہ منتخب ہو گیا۔",
    "book.dateLabel": "پسندیدہ تاریخ",
    "book.dateError": "براہ کرم درست آئندہ تاریخ منتخب کریں۔",
    "book.dateValid": "تاریخ منتخب ہو گئی۔",
    "book.slotLabel": "پسندیدہ ٹائم سلاٹ",
    "book.slotDefault": "آمد کا وقت منتخب کریں...",
    "book.slotError": "براہ کرم آمد کا وقت منتخب کریں۔",
    "book.slotValid": "ٹائم سلاٹ منتخب ہو گیا۔",
    "book.notesLabel": "اضافی ہدایات",
    "book.notesPlaceholder": "مسئلے کی تفصیل، گھر/اپارٹمنٹ نمبر یا قریبی مشہور جگہ لکھیں...",
    "book.submitBtn": "بکنگ کی درخواست جمع کریں",
    "book.selectedKicker": "منتخب کردہ سروس حوالہ",
    "book.protectTitle": "سہولت بکنگ تحفظ",
    "book.protect1Title": "پیشگی حتمی نرخ کی ضمانت",
    "book.protect1Desc": "ماہرین معائنے کے بعد کام شروع کرنے سے پہلے درست روپے کا تخمینہ کنفرم کرتے ہیں۔",
    "book.protect2Title": "2 گھنٹے پہلے مفت منسوخی",
    "book.protect2Desc": "اپنے آمد کے وقت سے 2 گھنٹے پہلے تک بغیر کسی فیس کے وقت بدلیں یا منسوخ کریں (تاخیر پر PKR 200 ہوم سروس فیس)۔",
    "book.protect3Title": "60 منٹ تاخیر پر مکمل ریفنڈ",
    "book.protect3Desc": "ماہر کے 60 منٹ سے زیادہ تاخیر کرنے پر 100 فیصد رقم واپس حاصل کریں۔",

    // My Bookings Page (my-bookings.html)
    "myb.kicker": "گھریلو شیڈول",
    "myb.title": "میری بکنگز",
    "myb.subtitle": "زیرِ التوا، تصدیق شدہ، مکمل اور منسوخ تمام بکنگ مراحل ایک جگہ دیکھیں۔",
    "myb.newBtn": "نئی بکنگ",
    "myb.filterAll": "تمام",
    "myb.clearAll": "سب صاف کریں",
    "myb.restoreSamples": "نمونہ بکنگز بحال کریں",
    "myb.statusPending": "زیرِ التوا",
    "myb.statusConfirmed": "تصدیق شدہ",
    "myb.statusCompleted": "مکمل",
    "myb.statusCancelled": "منسوخ",
    "myb.dateKey": "تاریخ",
    "myb.slotKey": "ٹائم سلاٹ",
    "myb.areaKey": "علاقہ",
    "myb.viewProvider": "پروفائل دیکھیں",
    "myb.cancelBtn": "بکنگ منسوخ کریں",
    "myb.bookAgain": "دوبارہ بک کریں",
    "myb.emptyTitle": "کوئی بکنگ نہیں ملی",
    "myb.emptyDesc": "اس فہرست میں فی الحال کوئی بکنگ موجود نہیں۔ تصدیق شدہ کراچی ماہرین دیکھیں یا نمونہ بکنگز بحال کریں۔",

    // SweetAlert2 dynamic strings
    "swal.bookSuccessTitle": "بکنگ کی درخواست محفوظ ہو گئی",
    "swal.bookSuccessText": "آپ کی سروس بکنگ میری بکنگز میں محفوظ کر لی گئی ہے۔",
    "swal.viewBookings": "میری بکنگز دیکھیں",
    "swal.bookDone": "ٹھیک ہے",
    "swal.cancelTitle": "بکنگ منسوخ کر دی گئی",
    "swal.cancelText": "آپ کی بکنگ کا سٹیٹس محفوظ بکنگز میں اپ ڈیٹ کر دیا گیا ہے۔",
    "swal.statusClose": "بند کریں"
  };

  function getSavedTheme() {
    try {
      return localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
    } catch (e) {
      return "light";
    }
  }

  function getSavedLang() {
    try {
      return localStorage.getItem(LANG_KEY) === "ur" ? "ur" : "en";
    } catch (e) {
      return "en";
    }
  }

  function applyTheme(theme) {
    var isDark = theme === "dark";
    document.documentElement.classList.toggle("dark", isDark);
    document.documentElement.setAttribute("data-theme", theme);

    var buttons = document.querySelectorAll("[data-theme-toggle]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", isDark ? "true" : "false");
    }

    var labels = document.querySelectorAll("[data-theme-label]");
    var lang = getSavedLang();
    for (var j = 0; j < labels.length; j++) {
      if (lang === "ur") {
        labels[j].textContent = isDark ? URDU_STRINGS["toggle.themeLight"] : URDU_STRINGS["toggle.themeDark"];
      } else {
        labels[j].textContent = isDark ? "Light" : "Dark";
      }
    }
  }

  function captureEnglishDefaults() {
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      if (!nodes[i].hasAttribute("data-en")) {
        nodes[i].setAttribute("data-en", nodes[i].textContent);
      }
    }
    var placeholders = document.querySelectorAll("[data-i18n-placeholder]");
    for (var j = 0; j < placeholders.length; j++) {
      if (!placeholders[j].hasAttribute("data-en-placeholder")) {
        placeholders[j].setAttribute(
          "data-en-placeholder",
          placeholders[j].getAttribute("placeholder") || ""
        );
      }
    }
  }

  function applyLang(lang) {
    captureEnglishDefaults();
    var isUrdu = lang === "ur";
    document.documentElement.lang = isUrdu ? "ur" : "en";
    document.documentElement.dir = isUrdu ? "rtl" : "ltr";

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (isUrdu && URDU_STRINGS[key]) {
        nodes[i].textContent = URDU_STRINGS[key];
      } else if (!isUrdu && nodes[i].hasAttribute("data-en")) {
        nodes[i].textContent = nodes[i].getAttribute("data-en");
      }
    }

    var placeholders = document.querySelectorAll("[data-i18n-placeholder]");
    for (var j = 0; j < placeholders.length; j++) {
      var pKey = placeholders[j].getAttribute("data-i18n-placeholder");
      if (isUrdu && URDU_STRINGS[pKey]) {
        placeholders[j].setAttribute("placeholder", URDU_STRINGS[pKey]);
      } else if (!isUrdu && placeholders[j].hasAttribute("data-en-placeholder")) {
        placeholders[j].setAttribute(
          "placeholder",
          placeholders[j].getAttribute("data-en-placeholder")
        );
      }
    }

    var langButtons = document.querySelectorAll("[data-lang-toggle]");
    for (var k = 0; k < langButtons.length; k++) {
      langButtons[k].setAttribute("aria-pressed", isUrdu ? "true" : "false");
      var badge = langButtons[k].querySelector("[data-lang-label]");
      if (badge) {
        badge.textContent = isUrdu ? "EN" : "اردو";
      }
    }

    applyTheme(getSavedTheme());
  }

  window.sahulatToggleTheme = function () {
    var next = document.documentElement.classList.contains("dark") ? "light" : "dark";
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (e) {}
    applyTheme(next);
  };

  window.sahulatToggleLang = function () {
    var next = document.documentElement.lang === "ur" ? "en" : "ur";
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch (e) {}
    applyLang(next);
  };

  window.sahulatRefreshI18n = function () {
    applyLang(getSavedLang());
  };

  window.sahulatGetSwalTheme = function () {
    var isDark = document.documentElement.classList.contains("dark");
    return {
      background: isDark ? "#132736" : "#FFFFFF",
      color: isDark ? "#F1F6FA" : "#0F2A4A"
    };
  };

  window.sahulatGetText = function (key, fallback) {
    if (getSavedLang() === "ur" && URDU_STRINGS[key]) {
      return URDU_STRINGS[key];
    }
    return fallback;
  };

  function init() {
    applyTheme(getSavedTheme());
    applyLang(getSavedLang());

    var themeBtns = document.querySelectorAll("[data-theme-toggle]");
    for (var i = 0; i < themeBtns.length; i++) {
      themeBtns[i].addEventListener("click", window.sahulatToggleTheme);
    }

    var langBtns = document.querySelectorAll("[data-lang-toggle]");
    for (var j = 0; j < langBtns.length; j++) {
      langBtns[j].addEventListener("click", window.sahulatToggleLang);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
