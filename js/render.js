(() => {
  const D = window.PORTFOLIO;
  const P = D.profile;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const T = window.T || ((k) => k);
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
  const mail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(P.email)}&su=${encodeURIComponent(T("mailSubject"))}`;
  const gh = `https://github.com/${P.github}`;
  $$("[data-mailto]").forEach((a) => (a.href = mail));
  $$("[data-github]").forEach((a) => (a.href = gh));
  $$("[data-services]").forEach((a) => (a.href = P.services));
  $("[data-email]").textContent = P.email;
  $$("[data-copy-email]").forEach((btn) =>
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(P.email);
        btn.textContent = T("copied");
      } catch {
        btn.textContent = T("failed");
      }
      clearTimeout(btn._t);
      btn._t = setTimeout(() => (btn.textContent = T("copy")), 1800);
    })
  );
  $("[data-github-label]").textContent = `github.com/${P.github}`;
  const wa = P.whatsapp;
  $$("[data-whatsapp]").forEach((a) => (a.href = `https://wa.me/${wa}?text=${encodeURIComponent(T("wa"))}`));
  // 6285750281871 -> +62 857-5028-1871
  $("[data-whatsapp-label]").textContent = `+${wa.slice(0, 2)} ${wa.slice(2, 5)}-${wa.slice(5, 9)}-${wa.slice(9)}`;
  $$("[data-instagram]").forEach((a) => (a.href = `https://www.instagram.com/${P.instagram}/`));
  $("[data-instagram-label]").textContent = `@${P.instagram}`;
  $$("[data-linkedin]").forEach((a) => (a.href = `https://www.linkedin.com/in/${P.linkedin}/`));
  $("[data-linkedin-label]").textContent = `linkedin.com/in/${P.linkedin}`;
  const cv = P.cv[window.LANG] || P.cv.id;
  $$("[data-cv]").forEach((a) => (a.href = cv));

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
  const words = T("marquee");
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
          ${p.img ? `<img src="${esc(p.img)}" alt="${esc(T("shot"))} ${esc(p.name)}" loading="lazy" />` : `<div class="card__type">${esc(p.name)}</div>`}
          <span class="card__glare" aria-hidden="true"></span>
          ${open ? `<span class="card__cta" aria-hidden="true">${T("open")} <i class="card__cta-arrow">↗</i></span>` : ""}
        </div>
        <div class="card__meta">
          <span class="card__num">${pad(i + 1)}</span>
          <h3 class="card__name">${esc(p.name)}</h3>
          <p class="card__tag">${esc((p.cover || p.tech).toUpperCase())}</p>
          <p class="card__desc">${esc(p.about || p.desc)}</p>
          <ul class="card__tech" aria-label="${esc(T("tech"))}">${tech}</ul>
        </div>`;
      return open
        ? `<a class="card glass" href="${esc(p.url)}" target="_blank" rel="noopener">${inner}</a>`
        : `<div class="card glass is-private">${inner}<span class="badge">${T("private")}</span></div>`;
    })
    .join("");
  $("[data-total-projects]").textContent = D.projects.length;

  // Research
  $("[data-research]").innerHTML = D.research
    .map((r, i) => {
      const badge = r.private ? `<span class="badge">${T("private")}</span>` : `<span class="badge badge--open">${T("public")}</span>`;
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
        p.private ? `<span class="pill">${T("private")}</span>` : ""
      ].join("");
      const body = `
        <span class="row__num">${pad(i + 1)}</span>
        <span class="row__main"><strong>${esc(p.name)}</strong><span>${esc(p.desc)}</span></span>
        <span class="row__tech">${esc(p.tech)}</span>
        <span class="row__tags">${tags}</span>
        <em class="row__year">${p.year}</em>`;
      const img = p.img ? ` data-img="${esc(p.img)}"` : "";
      const attrs = `data-cat="${esc((p.cat || []).join(" "))}" data-q="${esc([p.name, p.desc, p.tech, p.cover].join(" ").toLowerCase())}"`;
      return p.url && !p.private
        ? `<li ${attrs}><a class="row" href="${esc(p.url)}" target="_blank" rel="noopener"${img} data-label="${esc(p.name)}">${body}</a></li>`
        : `<li ${attrs}><div class="row is-private">${body}</div></li>`;
    })
    .join("");

  // Archive filter: one category chip at a time, combined with the search box.
  const chips = $("[data-filter-chips]");
  const search = $("[data-filter-search]");
  const rows = $("[data-archive]");
  const empty = $("[data-filter-empty]");
  const countEl = $("[data-archive-count]");
  const items = $$("[data-archive] > li");
  const cats = [{ id: "all", name: T("all") }, ...(D.categories || [])]
    .map((c) => ({ ...c, n: c.id === "all" ? D.projects.length : D.projects.filter((p) => (p.cat || []).includes(c.id)).length }))
    .filter((c) => c.n > 0);
  chips.innerHTML = cats
    .map((c) => `<button class="chip glass" type="button" data-cat="${esc(c.id)}" aria-pressed="${c.id === "all"}">${esc(c.name)}<sup>${c.n}</sup></button>`)
    .join("");
  let active = "all";
  const applyFilter = () => {
    const words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    items.forEach((li) => {
      const inCat = active === "all" || li.dataset.cat.split(" ").includes(active);
      const ok = inCat && words.every((w) => li.dataset.q.includes(w));
      li.hidden = !ok;
      li.classList.remove("is-last");
      if (ok) shown++;
    });
    const visible = items.filter((li) => !li.hidden);
    if (visible.length) visible[visible.length - 1].classList.add("is-last");
    countEl.textContent = shown;
    rows.hidden = shown === 0;
    empty.hidden = shown > 0;
    document.dispatchEvent(new CustomEvent("archive:filter", { detail: { shown: visible } }));
  };
  chips.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn || btn.dataset.cat === active) return;
    active = btn.dataset.cat;
    $$(".chip").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    applyFilter();
  });
  search.addEventListener("input", applyFilter);

  // Education, experience, certificates, skills, process
  $("[data-education]").innerHTML = D.education
    .map((e) => `<li><div><strong>${esc(e.title)}</strong><span>${esc(e.place)}</span>${e.note ? `<b class="edu__note">${esc(e.note)}</b>` : ""}</div><em>${esc(e.when)}</em></li>`)
    .join("");
  $("[data-experience]").innerHTML = (D.experience || [])
    .map(
      (e) => `<li><div><strong>${esc(e.title)}</strong><span>${esc(e.place)}</span>${
        e.points && e.points.length ? `<ul class="edu__points">${e.points.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : `<p>${esc(e.desc || "")}</p>`
      }</div><em>${esc(e.when)}</em></li>`
    )
    .join("");
  const certs = D.certificates || [];
  if (certs.length) {
    $("[data-cert-wrap]").hidden = false;
    $("[data-certificates]").innerHTML = certs
      .map((c) => {
        const body = `<div><strong>${esc(c.name)}</strong><span>${esc(c.issuer || "")}</span></div><em>${esc(c.year || "")}</em>`;
        return c.url ? `<li><a href="${esc(c.url)}" target="_blank" rel="noopener">${body}</a></li>` : `<li>${body}</li>`;
      })
      .join("");
  }
  $("[data-skills]").innerHTML = D.skills.map((s) => `<li>${esc(s.toUpperCase())}</li>`).join("");
  $("[data-process]").innerHTML = D.process
    .map((s, i) => `<li><span class="process__num">${pad(i + 1)}</span><strong>${esc(s.name.toUpperCase())}</strong><p>${esc(s.text)}</p></li>`)
    .join("");
})();
