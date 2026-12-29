// Language switch for the portfolio and the CV page.
// Order: ?lang= in the URL, then the last choice saved in localStorage, then Indonesian.
(() => {
  const KEY = "lang";
  const param = new URLSearchParams(location.search).get("lang");
  let saved = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch {}
  const LANG = param === "en" || param === "id" ? param : saved === "en" ? "en" : "id";
  try {
    if (param === "en" || param === "id") localStorage.setItem(KEY, param);
  } catch {}
  window.LANG = LANG;

  // Texts that JavaScript writes. Static HTML keeps its Indonesian text and only needs the "en" entries below.
  const STR = {
    id: {
      open: "BUKA PROYEK",
      shot: "Tangkapan layar",
      private: "PRIVAT",
      public: "PUBLIK",
      tech: "Teknologi",
      copy: "SALIN",
      copied: "TERSALIN ✓",
      failed: "GAGAL",
      drag: "GESER",
      view: "LIHAT",
      all: "Semua",
      wa: "Halo Khaidir, saya melihat portofolio Anda.",
      mailSubject: "Halo Khaidir",
      marquee: ["JURNAL INFORMATIKA", "MACHINE LEARNING", "EXPLAINABLE AI", "DATA GEOSPASIAL", "PERINGATAN DINI", "WEB DEVELOPMENT", "REPRODUKSIBILITAS"],
      title: "Muh. Khaidir Nur | Portofolio",
      switchTo: "Ganti bahasa ke English"
    },
    en: {
      open: "OPEN PROJECT",
      shot: "Screenshot of",
      private: "PRIVATE",
      public: "PUBLIC",
      tech: "Technologies",
      copy: "COPY",
      copied: "COPIED ✓",
      failed: "FAILED",
      drag: "DRAG",
      view: "VIEW",
      all: "All",
      wa: "Hi Khaidir, I saw your portfolio.",
      mailSubject: "Hello Khaidir",
      marquee: ["INFORMATICS JOURNALS", "MACHINE LEARNING", "EXPLAINABLE AI", "GEOSPATIAL DATA", "EARLY WARNING", "WEB DEVELOPMENT", "REPRODUCIBILITY"],
      title: "Muh. Khaidir Nur | Portfolio",
      switchTo: "Switch language to Bahasa Indonesia",

      loader: "MKN — PORTFOLIO",
      backTop: "Back to top",
      navProjects: "Projects",
      navResearch: "Research",
      navArchive: "Archive",
      navAbout: "About",
      navServices: "Services",
      navContact: "Contact",
      contactMe: "CONTACT ME",
      openMenu: "Open menu",
      bigWord: "PORTFOLIO",
      hello: "Hi, I'm",
      basedIn: "BASED IN",
      photoAlt: "Photo of Muh. Khaidir Nur",
      dragPhoto: "DRAG PHOTO",
      statYears: "YEARS<br />CREATING",
      statProjects: "PROJECTS &amp;<br />RESEARCH",
      statSkills: "LANGUAGES<br />&amp; TOOLS",
      cv: "DOWNLOAD CV",
      workTitle: 'FEATURED <span class="accent">PROJECTS</span>',
      seeAll: 'SEE ALL <span data-total-projects></span> PROJECTS <i class="arrow"></i>',
      researchTitle: 'RESEARCH <span class="accent">&amp; JOURNALS</span>',
      researchNote: 'I regularly write informatics journal articles. These are the manuscripts and reproduction packages I am working on. Repositories marked PRIVATE are not public yet. <a class="link-inline" href="https://khaidir16.github.io/rixx/riset/" target="_blank" rel="noopener">Read the abstracts</a>.',
      archiveTitle: 'ALL <span class="accent">PROJECTS</span>',
      projectsWord: "PROJECTS",
      filterLabel: "Filter projects by category",
      search: "Search projects or tech…",
      searchLabel: "Search projects",
      empty: "No project matches this filter.",
      githubAll: 'SEE EVERYTHING ON GITHUB <i class="arrow"></i>',
      aboutTitle: 'EDUCATION <span class="accent">&amp; SKILLS</span>',
      education: "EDUCATION",
      experience: "EXPERIENCE",
      skills: "SKILLS",
      certificates: "CERTIFICATES",
      processTitle: 'HOW I <span class="accent">WORK</span>',
      bigLine1: "LET'S BUILD",
      bigLine2: "SOMETHING",
      bigLine3: "USEFUL.",
      contactTitle: 'LET\'S <span class="accent">WORK TOGETHER</span> ✦',
      contactText: "I am open to research collaborations, data projects, and web development. Tell me about the problem, and we will find the answer together.",
      order: 'ORDER A SERVICE <i class="arrow"></i>',
      sendEmail: 'SEND AN EMAIL <i class="arrow"></i>',
      chatWa: 'CHAT ON WHATSAPP <i class="arrow"></i>',
      cvBtn: 'DOWNLOAD CV <i class="arrow"></i>',
      location: "LOCATION",
      backTopFoot: "BACK TO TOP ↑"
    }
  };

  window.T = (key) => STR[LANG][key] ?? STR.id[key] ?? key;

  // Copy every object; where an object has an "en" object and the page is in English, its fields replace the Indonesian ones.
  // A non-object "en" (such as profile.cv.en, a file path) stays an ordinary field.
  const isOverlay = (x) => !!x && typeof x === "object" && !Array.isArray(x);
  const localize = (v) => {
    if (Array.isArray(v)) return v.map(localize);
    if (!v || typeof v !== "object") return v;
    const overlay = isOverlay(v.en);
    const out = {};
    Object.keys(v).forEach((k) => {
      if (k !== "en" || !overlay) out[k] = localize(v[k]);
    });
    if (LANG === "en" && overlay) Object.assign(out, localize(v.en));
    return out;
  };
  if (window.PORTFOLIO) window.PORTFOLIO = localize(window.PORTFOLIO);

  const html = document.documentElement;
  html.lang = LANG;
  html.dataset.lang = LANG;

  if (LANG === "en") {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const t = STR.en[el.dataset.i18n];
      if (t !== undefined) el.textContent = t;
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const t = STR.en[el.dataset.i18nHtml];
      if (t !== undefined) el.innerHTML = t;
    });
    // Format: data-i18n-attr="aria-label:openMenu;placeholder:search"
    document.querySelectorAll("[data-i18n-attr]").forEach((el) =>
      el.dataset.i18nAttr.split(";").forEach((pair) => {
        const [attr, key] = pair.split(":");
        if (STR.en[key] !== undefined) el.setAttribute(attr, STR.en[key]);
      })
    );
    if (document.title.includes("Portofolio")) document.title = STR.en.title;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = canonical.href.split("?")[0] + "?lang=en";
    const locale = document.querySelector('meta[property="og:locale"]');
    if (locale) locale.content = "en_US";
  }

  document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
    btn.setAttribute("aria-label", T("switchTo"));
    btn.addEventListener("click", () => {
      const next = LANG === "en" ? "id" : "en";
      try {
        localStorage.setItem(KEY, next);
      } catch {}
      const url = new URL(location.href);
      if (next === "en") url.searchParams.set("lang", "en");
      else url.searchParams.delete("lang");
      html.classList.add("is-switching");
      setTimeout(() => location.assign(url.href), 260);
    });
  });
})();
