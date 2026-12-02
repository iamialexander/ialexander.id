const TRANSLATIONS = {
  en: {
    "nav.about": "About",
    "nav.research": "Research",
    "nav.publications": "Publications",
    "nav.grants": "Grants",
    "nav.teaching": "Teaching",
    "nav.connect": "Connect",
    "hero.badge": "Profile",
    "hero.summary": "Assistant Professor, Subject Content Coordinator, and Doctoral Researcher in Computer Science at Bina Nusantara University. Focused on Indoor Positioning Systems, Internet of Things (IoT), Embedded Systems, and Applied Computer Networks.",
    "hero.ctaEmail": "Contact via Email",
    "fact.roleLabel": "Position",
    "fact.roleValue": "Assistant Professor (Lektor)",
    "fact.deptLabel": "Department",
    "fact.instLabel": "Institution",
    "about.eyebrow": "Academic Profile",
    "about.title": "Leadership & Education",
    "about.rolesTitle": "Academic & Leadership Roles",
    "role.deputy": "Deputy Head of Computer Engineering Department",
    "role.deputySub": "Bina Nusantara University (BINUS) · Oct 2025 – Present",
    "role.scc": "Subject Content Coordinator",
    "role.sccSub": "Bina Nusantara University (BINUS) · Apr – Sep 2025",
    "role.lab": "Head of Computer Engineering Laboratory",
    "role.labSub": "Bina Nusantara University (BINUS) · Oct 2022 – Mar 2025",
    "role.tc": "Teaching Coordinator — Computer Engineering Laboratory",
    "role.tcSub": "Bina Nusantara University (BINUS) · Apr 2017 – Sep 2022",
    "about.eduTitle": "Education",
    "edu.s3": "Doctor of Computer Science (S3)",
    "edu.s3Sub": "BINUS University · Ongoing",
    "edu.s2": "Master of Information Technology (M.T.I.)",
    "edu.s1": "Bachelor of Engineering (S.T.) — Computer Engineering",
    "research.eyebrow": "Focus Areas",
    "research.title": "Research & Engineering Expertise",
    "res.ipsTitle": "Indoor Positioning Systems",
    "res.ipsDesc": "Wi-Fi RSS fingerprinting, wireless localization technologies, and machine learning classification for indoor environments.",
    "res.iotTitle": "IoT & Embedded Systems",
    "res.iotDesc": "Microcontroller-based automation (ESP32), smart agriculture, environmental sensing, and real-time telemetry.",
    "res.netTitle": "Computer Networks & Security",
    "res.netDesc": "Routing & switching, wide area networks, enterprise infrastructure, and network information security.",
    "res.sysTitle": "Databases & Applied AI",
    "res.sysDesc": "Applied machine learning pipelines, structured data systems, and intelligent hardware-software integration.",
    "pub.eyebrow": "Selected Works",
    "pub.title": "Recent Publications",
    "pub.filterAll": "All",
    "pub.citedBy": "Cited by (Google Scholar)",
    "pub.all": "All",
    "pub.since2021": "Since 2021",
    "pub.citations": "Citations",
    "pub.p1": "Smart agricultural deployment utilizing capacitive soil moisture sensors and microcontrollers for automated rice field monitoring.",
    "pub.p2": "Embedded IoT deployment for automated aquatic environment monitoring and scheduled feeding.",
    "pub.p3": "IoT hardware integration for automated livestock weight tracking and farm telemetry.",
    "pub.p5": "Systematic Literature Review evaluating wireless technologies utilized within Indoor Positioning Systems.",
    "pub.p6": "Controlled environment agriculture combining automated LED lighting and IoT monitoring.",
    "pub.p7": "Analysis of key adoption factors and implementation challenges in Behavior Driven Development (BDD).",
    "pub.p8": "Indoor localization study combining Bluetooth Low Energy (BLE) beacons with machine learning prediction.",
    "pub.viewScholar": "View full list on Google Scholar",
    "pub.viewScopus": "View Scopus Author Profile",
    "pub.viewBinus": "View BINUS Scholar",
    "grants.eyebrow": "Funded Projects",
    "grants.title": "Research Grants",
    "teach.eyebrow": "Courses & Credentials",
    "teach.title": "Teaching & Certifications",
    "teach.coursesTitle": "Courses Taught",
    "teach.expTitle": "Teaching Experience",
    "teach.achTitle": "Achievement",
    "teach.certsTitle": "Professional Certifications",
    "connect.eyebrow": "Profiles & Links",
    "connect.title": "Connect with Me",
    "footer.note": "Computer Engineering Department, BINUS University"
  },
  id: {
    "nav.about": "Profil",
    "nav.research": "Riset",
    "nav.publications": "Publikasi",
    "nav.grants": "Hibah Riset",
    "nav.teaching": "Pengajaran",
    "nav.connect": "Tautan",
    "hero.badge": "Profile",
    "hero.summary": "Assistant Professor (Lektor), Subject Content Coordinator, dan kandidat Doktor Ilmu Komputer di Universitas Bina Nusantara. Berfokus pada Indoor Positioning Systems, Internet of Things (IoT), Sistem Tertanam, dan Jaringan Komputer Terapan.",
    "hero.ctaEmail": "Hubungi via Email",
    "fact.roleLabel": "Jabatan Akademik",
    "fact.roleValue": "Assistant Professor (Lektor)",
    "fact.deptLabel": "Program Studi",
    "fact.instLabel": "Institusi",
    "about.eyebrow": "Profil Akademik",
    "about.title": "Kepemimpinan & Pendidikan",
    "about.rolesTitle": "Peran Akademik & Struktural",
    "role.deputy": "Deputy Head of Computer Engineering Department",
    "role.deputySub": "Universitas Bina Nusantara (BINUS) · Okt 2025 – Sekarang",
    "role.scc": "Subject Content Coordinator",
    "role.sccSub": "Universitas Bina Nusantara (BINUS) · Apr – Sep 2025",
    "role.lab": "Head of Computer Engineering Laboratory",
    "role.labSub": "Universitas Bina Nusantara (BINUS) · Okt 2022 – Mar 2025",
    "role.tc": "Teaching Coordinator — Computer Engineering Laboratory",
    "role.tcSub": "Universitas Bina Nusantara (BINUS) · Apr 2017 – Sep 2022",
    "about.eduTitle": "Pendidikan",
    "edu.s3": "Doktor Ilmu Komputer (S3)",
    "edu.s3Sub": "BINUS University · Sedang Berjalan",
    "edu.s2": "Magister Teknik Informatika (M.T.I.)",
    "edu.s1": "Sarjana Teknik (S.T.) — Teknik Komputer",
    "research.eyebrow": "Bidang Fokus",
    "research.title": "Riset & Keahlian Teknis",
    "res.ipsTitle": "Indoor Positioning Systems",
    "res.ipsDesc": "Wi-Fi RSS fingerprinting, teknologi lokalisasi nirkabel, dan klasifikasi machine learning untuk lingkungan dalam ruangan.",
    "res.iotTitle": "IoT & Sistem Tertanam",
    "res.iotDesc": "Otomasi berbasis mikrokontroler (ESP32), smart agriculture, sensor lingkungan, dan telemetri waktu nyata.",
    "res.netTitle": "Jaringan Komputer & Keamanan",
    "res.netDesc": "Routing & switching, wide area networks, infrastruktur jaringan, dan keamanan informasi.",
    "res.sysTitle": "Basis Data & AI Terapan",
    "res.sysDesc": "Pipeline machine learning terapan, sistem basis data terstruktur, dan integrasi perangkat keras-lunak cerdas.",
    "pub.eyebrow": "Karya Pilihan",
    "pub.title": "Publikasi Terbaru",
    "pub.filterAll": "Semua",
    "pub.citedBy": "Dikutip oleh (Google Scholar)",
    "pub.all": "Semua",
    "pub.since2021": "Sejak 2021",
    "pub.citations": "Kutipan",
    "pub.p1": "Implementasi pertanian cerdas menggunakan sensor kelembaban tanah kapasitif dan mikrokontroler untuk pemantauan sawah otomatis.",
    "pub.p2": "Sistem IoT tertanam untuk pemantauan kualitas akuarium dan pemberian pakan otomatis berbasis ESP32.",
    "pub.p3": "Integrasi perangkat keras IoT untuk sistem penimbangan gantung otomatis pada peternakan unggas.",
    "pub.p5": "Tinjauan Literatur Sistematis (SLR) mengenai teknologi nirkabel dalam Indoor Positioning System.",
    "pub.p6": "Pertanian lingkungan terkendali yang menggabungkan pencahayaan LED otomatis dan pemantauan IoT.",
    "pub.p7": "Analisis faktor keberhasilan dan tantangan implementasi dalam Behavior Driven Development (BDD).",
    "pub.p8": "Studi lokalisasi dalam ruangan yang menggabungkan beacon Bluetooth Low Energy (BLE) dengan prediksi machine learning.",
    "pub.viewScholar": "Lihat daftar lengkap di Google Scholar",
    "pub.viewScopus": "Lihat Profil Penulis Scopus",
    "pub.viewBinus": "Lihat BINUS Scholar",
    "grants.eyebrow": "Proyek Terdanai",
    "grants.title": "Hibah Riset",
    "teach.eyebrow": "Mata Kuliah & Sertifikasi",
    "teach.title": "Pengajaran & Sertifikasi",
    "teach.coursesTitle": "Mata Kuliah yang Diampu",
    "teach.expTitle": "Pengalaman Mengajar",
    "teach.achTitle": "Penghargaan & Prestasi",
    "teach.certsTitle": "Sertifikasi Profesional",
    "connect.eyebrow": "Profil & Tautan",
    "connect.title": "Terhubung dengan Saya",
    "footer.note": "Jurusan Teknik Komputer, Universitas Bina Nusantara"
  }
};

(function init() {
  const html = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const langBtn = document.getElementById("lang-toggle");
  const menuBtn = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Theme
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    html.setAttribute("data-theme", savedTheme);
  }

  themeBtn?.addEventListener("click", () => {
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });

  // Language
  let currentLang = localStorage.getItem("lang") === "id" ? "id" : "en";
  function applyLang(lang) {
    currentLang = lang;
    localStorage.setItem("lang", lang);
    html.setAttribute("lang", lang);
    if (langBtn) langBtn.textContent = lang.toUpperCase();
    const dict = TRANSLATIONS[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
  }
  applyLang(currentLang);

  langBtn?.addEventListener("click", () => {
    applyLang(currentLang === "en" ? "id" : "en");
  });

  // Mobile menu
  menuBtn?.addEventListener("click", () => {
    const isHidden = mobileMenu.hasAttribute("hidden");
    if (isHidden) {
      mobileMenu.removeAttribute("hidden");
      menuBtn.setAttribute("aria-expanded", "true");
    } else {
      mobileMenu.setAttribute("hidden", "");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  mobileMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.setAttribute("hidden", "");
      menuBtn?.setAttribute("aria-expanded", "false");
    });
  });

  // Publication filter
  const filterBtns = document.querySelectorAll(".filter-btn");
  const pubItems = document.querySelectorAll(".pub-item");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      pubItems.forEach((item) => {
        const cat = item.getAttribute("data-category");
        if (filter === "all" || cat === filter) {
          item.removeAttribute("hidden");
        } else {
          item.setAttribute("hidden", "");
        }
      });
    });
  });
})();
