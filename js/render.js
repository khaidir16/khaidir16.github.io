(() => {
  const D = window.PORTFOLIO;
  const P = D.profile;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const byId = Object.fromEntries(D.projects.map((p) => [p.id, p]));

  const projectUrls = new Set(D.projects.map((p) => p.url).filter(Boolean));
  const extraResearch = D.research.filter((r) => !r.url || !projectUrls.has(r.url)).length;
  const totalWorks = D.projects.length + extraResearch;
  window.PORTFOLIO_COUNTS = {
    years: Math.max(1, new Date().getFullYear() - P.sinceYear),
    projects: totalWorks,
    skills: D.skills.length
  };

  // Profile
  $("[data-first]").textContent = P.first;
  $("[data-last]").textContent = P.last;
  $("[data-role]").innerHTML = P.role.map(esc).join("<br />");
  $("[data-bio]").textContent = P.bio;
  $$("[data-city]").forEach((el) => (el.textContent = P.city.toUpperCase()));
  $("[data-tagline]").innerHTML = P.tagline.map(esc).join("<br />");
  $("[data-quote]").textContent = P.quote;
  $("[data-year]").textContent = new Date().getFullYear();

  // Gmail's web composer instead of mailto:, which on Windows without a mail app only opens the Microsoft Store.
  const mail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(P.email)}&su=${encodeURIComponent("Halo Khaidir")}`;
  const gh = `https://github.com/${P.github}`;
  $$("[data-mailto]").forEach((a) => (a.href = mail));
  $$("[data-github]").forEach((a) => (a.href = gh));
  $$("[data-services]").forEach((a) => (a.href = P.services));
  $("[data-email]").textContent = P.email;
  $$("[data-copy-email]").forEach((btn) =>
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(P.email);
        btn.textContent = "TERSALIN ✓";
      } catch {
        btn.textContent = "GAGAL";
      }
      clearTimeout(btn._t);
      btn._t = setTimeout(() => (btn.textContent = "SALIN"), 1800);
    })
  );
  $("[data-github-label]").textContent = `github.com/${P.github}`;
  const wa = P.whatsapp;
  $$("[data-whatsapp]").forEach((a) => (a.href = `https://wa.me/${wa}?text=${encodeURIComponent("Halo Khaidir, saya melihat portofolio Anda.")}`));
  // 6285750281871 -> +62 857-5028-1871
  $("[data-whatsapp-label]").textContent = `+${wa.slice(0, 2)} ${wa.slice(2, 5)}-${wa.slice(5, 9)}-${wa.slice(9)}`;
  $$("[data-instagram]").forEach((a) => (a.href = `https://www.instagram.com/${P.instagram}/`));
  $("[data-instagram-label]").textContent = `@${P.instagram}`;

  // Photo: falls back to the monogram until assets/foto.webp exists.
  const photo = $("[data-photo]");
  photo.addEventListener("load", () => photo.closest(".hero__frame").classList.add("has-photo"));
  const photos = P.photos || [P.photo];
  photo.src = photos[0];
  // Preload the other photos so the swap after a drag shows no blank frame.
  photos.slice(1).forEach((src) => (new Image().src = src));

  // Scale the backdrop word so it spans the full content width at any viewport.
  const big = $(".hero__big");
  const fitBig = () => {
    const word = big.firstElementChild;
    big.style.fontSize = "100px";
    big.style.fontSize = `${(100 * big.clientWidth) / word.offsetWidth}px`;
  };
  fitBig();
  addEventListener("resize", fitBig);
  if (document.fonts) document.fonts.ready.then(fitBig);

  // Marquee and footer loop
  const words = ["JURNAL INFORMATIKA", "MACHINE LEARNING", "EXPLAINABLE AI", "DATA GEOSPASIAL", "PERINGATAN DINI", "WEB DEVELOPMENT", "REPRODUKSIBILITAS"];
  const strip = words.map((w) => `<span>${w}</span><b>✦</b>`).join("");
  $("[data-marquee]").innerHTML = strip + strip;
  const foot = `<span>MUH. KHAIDIR NUR</span><b>✦</b><span>DATA SCIENTIST</span><b>✦</b><span>WEB DEVELOPER</span><b>✦</b>`;
  $("[data-footer-loop]").innerHTML = foot.repeat(4);

  // Featured cards
  const featured = D.featured.map((id) => byId[id]).filter(Boolean);
  $("[data-featured]").innerHTML = featured
    .map((p, i) => {
      const open = p.url && !p.private;
      const tech = p.tech.split("·").map((t) => `<li>${esc(t.trim())}</li>`).join("");
      const inner = `
        <div class="card__media">
          ${p.img ? `<img src="${esc(p.img)}" alt="Tangkapan layar ${esc(p.name)}" loading="lazy" />` : `<div class="card__type">${esc(p.name)}</div>`}
          <span class="card__glare" aria-hidden="true"></span>
          ${open ? `<span class="card__cta" aria-hidden="true">BUKA PROYEK <i class="card__cta-arrow">↗</i></span>` : ""}
        </div>
        <div class="card__meta">
          <span class="card__num">${pad(i + 1)}</span>
          <h3 class="card__name">${esc(p.name)}</h3>
          <p class="card__tag">${esc((p.cover || p.tech).toUpperCase())}</p>
          <p class="card__desc">${esc(p.about || p.desc)}</p>
          <ul class="card__tech" aria-label="Teknologi">${tech}</ul>
        </div>`;
      return open
        ? `<a class="card glass" href="${esc(p.url)}" target="_blank" rel="noopener">${inner}</a>`
        : `<div class="card glass is-private">${inner}<span class="badge">PRIVAT</span></div>`;
    })
    .join("");
  $("[data-total-projects]").textContent = D.projects.length;

  // Research
  $("[data-research]").innerHTML = D.research
    .map((r, i) => {
      const badge = r.private ? `<span class="badge">PRIVAT</span>` : `<span class="badge badge--open">PUBLIK</span>`;
      const body = `
        <span class="paper__num">${pad(i + 1)}</span>
        <div class="paper__body">
          <h3>${esc(r.title)}</h3>
          <p>${esc(r.area)}${r.note ? ` · <em>${esc(r.note)}</em>` : ""}</p>
        </div>
        ${badge}`;
      return r.url && !r.private
        ? `<li><a class="paper" href="${esc(r.url)}" target="_blank" rel="noopener">${body}<i class="arrow"></i></a></li>`
        : `<li><div class="paper">${body}</div></li>`;
    })
    .join("");

  // Archive rows
  $("[data-archive-count]").textContent = D.projects.length;
  $("[data-archive]").innerHTML = D.projects
    .map((p, i) => {
      const tags = [
        p.status === "live" ? `<span class="pill pill--live">LIVE</span>` : "",
        p.status === "dev" ? `<span class="pill">DEV</span>` : "",
        p.private ? `<span class="pill">PRIVAT</span>` : ""
      ].join("");
      const body = `
        <span class="row__num">${pad(i + 1)}</span>
        <span class="row__main"><strong>${esc(p.name)}</strong><span>${esc(p.desc)}</span></span>
        <span class="row__tech">${esc(p.tech)}</span>
        <span class="row__tags">${tags}</span>
        <em class="row__year">${p.year}</em>`;
      const img = p.img ? ` data-img="${esc(p.img)}"` : "";
      return p.url && !p.private
        ? `<li><a class="row" href="${esc(p.url)}" target="_blank" rel="noopener"${img} data-label="${esc(p.name)}">${body}</a></li>`
        : `<li><div class="row is-private">${body}</div></li>`;
    })
    .join("");

  // Education, skills, process
  $("[data-education]").innerHTML = D.education
    .map((e) => `<li><div><strong>${esc(e.title)}</strong><span>${esc(e.place)}</span></div><em>${esc(e.when)}</em></li>`)
    .join("");
  $("[data-skills]").innerHTML = D.skills.map((s) => `<li>${esc(s.toUpperCase())}</li>`).join("");
  $("[data-process]").innerHTML = D.process
    .map((s, i) => `<li><span class="process__num">${pad(i + 1)}</span><strong>${esc(s.name.toUpperCase())}</strong><p>${esc(s.text)}</p></li>`)
    .join("");
})();
