(() => {
  const root = document.documentElement;
  const body = document.body;
  const loader = document.querySelector(".loader");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  const counts = window.PORTFOLIO_COUNTS || {};
  const T = window.T || ((k) => k);

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  setupMenu();

  // Without GSAP or with reduced motion, show the final state with no animation.
  if (!hasGsap || reduced) {
    loader && loader.remove();
    body.classList.remove("is-loading");
    $$("[data-count]").forEach((el) => (el.textContent = counts[el.dataset.count] ?? 0));
    $$(".process li").forEach((li) => li.style.setProperty("--fill", 1));
    if (typeof window.gsap !== "undefined") setupPhotoDrag(false);
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ---------- Smooth scroll ---------- */
  let lenis = null;
  if (typeof window.Lenis !== "undefined") {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    lenis.stop();
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  if (lenis) {
    $$('a[href^="#"]').forEach((a) =>
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href");
        const target = id === "#top" ? 0 : $(id);
        if (target === null) return;
        e.preventDefault();
        lenis.scrollTo(target, { duration: 1.4 });
      })
    );
  }

  /* ---------- Split text ---------- */
  function splitChars(el) {
    const out = [];
    const walk = (node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) return frag.append(document.createTextNode(part));
            const word = document.createElement("span");
            word.style.display = "inline-block";
            word.style.whiteSpace = "nowrap";
            [...part].forEach((c) => {
              const s = document.createElement("span");
              s.className = "ch";
              s.textContent = c;
              word.append(s);
              out.push(s);
            });
            frag.append(word);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1 && child.tagName !== "BR") {
          walk(child);
        }
      });
    };
    walk(el);
    return out;
  }
  function splitWords(el) {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map((w) => `<span class="w">${w}</span>`).join(" ");
    return $$(".w", el);
  }

  /* ---------- Hero ---------- */
  const hero = $(".hero");
  const heroChars = $$(".hero__word").flatMap(splitChars);
  const frame = $(".hero__frame");
  gsap.set(heroChars, { yPercent: 110 });
  gsap.set(frame, { clipPath: "inset(100% 0% 0% 0%)", scale: 1.08, filter: "blur(18px)" });
  const bigWord = $(".hero__big span");
  const bigChars = [...bigWord.textContent].map((c, i) => {
    const s = document.createElement("span");
    s.className = "bch";
    s.style.setProperty("--i", i);
    s.textContent = c;
    return s;
  });
  bigWord.replaceChildren(...bigChars);
  bigWord.classList.add("is-split");
  gsap.set(bigChars, { yPercent: 70, autoAlpha: 0 });
  gsap.set(".hero__hello", { clipPath: "inset(-30% 100% -30% -10%)" });
  gsap.set([".hero__hello", ".hero__role", ".hero__bio", ".hero__city", ".hero__actions", ".hero__right", ".scroll-cue"], { autoAlpha: 0, y: 24 });
  // Only fade the header: a transform on it would trap the fixed mobile menu inside the header box.
  gsap.set(".header", { autoAlpha: 0 });

  function countUp() {
    $$("[data-count]").forEach((el) => {
      const o = { v: 0 };
      gsap.to(o, {
        v: counts[el.dataset.count] ?? 0,
        duration: 2,
        ease: "power3.out",
        onUpdate: () => (el.textContent = Math.round(o.v))
      });
    });
  }

  // Decode text from random glyphs, left to right, keeping <br> and other markup in place.
  function scramble(el, duration = 1.2) {
    const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+/<>";
    const nodes = [];
    const walk = (n) => n.childNodes.forEach((c) => (c.nodeType === 3 ? nodes.push({ n: c, t: c.textContent }) : walk(c)));
    walk(el);
    const o = { p: 0 };
    gsap.to(o, {
      p: 1,
      duration,
      ease: "power1.inOut",
      onUpdate: () =>
        nodes.forEach(({ n, t }) => {
          const k = Math.floor(t.length * o.p);
          n.textContent = t.slice(0, k) + [...t.slice(k)].map((c) => (/\s/.test(c) ? c : glyphs[(Math.random() * glyphs.length) | 0])).join("");
        }),
      onComplete: () => nodes.forEach(({ n, t }) => (n.textContent = t))
    });
  }

  function heroIntro() {
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.to(bigChars, { yPercent: 0, autoAlpha: 1, duration: 1.4, stagger: { each: 0.06, from: "center" } }, 0)
      .to(frame, { clipPath: "inset(0% 0% 0% 0%)", scale: 1, filter: "blur(0px)", duration: 1.8, clearProps: "clipPath,filter" }, 0.15)
      .to(".hero__hello", { autoAlpha: 1, y: 0, duration: 0.5 }, 0.2)
      .to(".hero__hello", { clipPath: "inset(-30% -10% -30% -10%)", duration: 1.6, ease: "power2.inOut", clearProps: "clipPath" }, 0.2)
      .to(heroChars, { yPercent: 0, duration: 1.2, stagger: 0.025, onComplete: () => $$(".hero__word").forEach((w) => (w.style.overflow = "visible")) }, 0.25)
      .add(() => scramble($(".hero__role"), 1.4), 0.6)
      .to([".hero__role", ".hero__bio", ".hero__city", ".hero__actions"], { autoAlpha: 1, y: 0, duration: 1, stagger: 0.1 }, 0.6)
      .add(() => scramble($("[data-city]"), 1), 0.8)
      .to(".hero__right", { autoAlpha: 1, y: 0, duration: 1, onStart: countUp }, 0.75)
      .to(".scroll-cue", { autoAlpha: 1, y: 0, duration: 1 }, 0.9)
      .to(".header", { autoAlpha: 1, duration: 1 }, 0.9);
  }

  /* ---------- Preloader ---------- */
  const num = $(".loader__num");
  const counter = { v: 0 };
  const intro = gsap.timeline({ paused: true });
  intro
    .to(counter, { v: 100, duration: 1.8, ease: "power2.inOut", onUpdate: () => (num.textContent = Math.round(counter.v)) }, 0)
    .to(".loader__bar span", { scaleX: 1, duration: 1.8, ease: "power2.inOut" }, 0)
    .to([".loader__count", ".loader__top", ".loader__bar"], { autoAlpha: 0, y: -30, duration: 0.5, ease: "power2.in" })
    .to(".loader__curtain--accent", { top: "0%", duration: 0.6, ease: "expo.inOut" }, "-=0.2")
    .to(".loader__curtain--dark", { top: "0%", duration: 0.6, ease: "expo.inOut" }, "-=0.42")
    .add(() => {
      body.classList.remove("is-loading");
      lenis && lenis.start();
      heroIntro();
    })
    .to(loader, { yPercent: -100, duration: 0.9, ease: "expo.inOut" })
    .add(() => {
      loader.remove();
      ScrollTrigger.refresh();
    });

  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    intro.play();
  };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(start);
  setTimeout(start, 2500);

  /* ---------- Hero: pointer effects ---------- */
  if (finePointer) {
    gsap.set(".hero__photo", { transformPerspective: 1100 });
    const wx = gsap.quickTo(".hero__name", "x", { duration: 1.2, ease: "power3" });
    const px = gsap.quickTo(".hero__photo", "x", { duration: 1.4, ease: "power3" });
    const py = gsap.quickTo(".hero__photo", "y", { duration: 1.4, ease: "power3" });
    const tx = gsap.quickTo(".hero__photo", "rotationY", { duration: 1.2, ease: "power3" });
    const ty = gsap.quickTo(".hero__photo", "rotationX", { duration: 1.2, ease: "power3" });
    const gx = gsap.quickTo(".hero__glow", "x", { duration: 2, ease: "power3" });
    const lifts = bigChars.map((c) => gsap.quickTo(c, "y", { duration: 0.6, ease: "power3" }));
    const spot = { x: innerWidth / 2, y: innerHeight * 0.45 };
    const dots = $(".hero__dots");
    const moveSpot = (x, y) =>
      gsap.to(spot, {
        x,
        y,
        duration: 0.6,
        ease: "power3",
        overwrite: true,
        onUpdate: () => {
          dots.style.setProperty("--mx", `${spot.x}px`);
          dots.style.setProperty("--my", `${spot.y}px`);
        }
      });
    hero.addEventListener("mousemove", (e) => {
      const rx = e.clientX / innerWidth - 0.5;
      const ry = e.clientY / innerHeight - 0.5;
      wx(rx * -18);
      px(rx * 22);
      py(ry * 14);
      tx(rx * 12);
      ty(ry * -8);
      gx(rx * 80);
      const r = hero.getBoundingClientRect();
      moveSpot(e.clientX - r.left, e.clientY - r.top);
      const reach = innerWidth * 0.16;
      bigChars.forEach((c, i) => {
        const b = c.getBoundingClientRect();
        const d = Math.abs(e.clientX - (b.left + b.width / 2));
        lifts[i](-Math.max(0, 1 - d / reach) * b.height * 0.05);
      });
    });
    hero.addEventListener("mouseleave", () => {
      lifts.forEach((l) => l(0));
      tx(0);
      ty(0);
    });
    heroChars.forEach((ch) =>
      ch.addEventListener("mouseenter", () => {
        if (gsap.isTweening(ch)) return;
        gsap.timeline()
          .to(ch, { y: -16, rotation: gsap.utils.random(-8, 8), color: "#b98cff", duration: 0.22, ease: "power2.out" })
          .to(ch, { y: 0, rotation: 0, color: "", duration: 0.6, ease: "bounce.out", clearProps: "color" });
      })
    );
  }

  setupPhotoDrag(true);
  heroParticles();
  gsap.to([$("[data-photo]"), $(".hero__next")], { y: -12, duration: 2.8, ease: "sine.inOut", yoyo: true, repeat: -1 });

  /* ---------- Hero: scroll ---------- */
  gsap.to(".hero__big", {
    yPercent: 35,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
  });
  gsap.to(bigChars, {
    x: (i) => (i - (bigChars.length - 1) / 2) * innerWidth * 0.018,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true }
  });
  gsap.to(".hero__inner", {
    yPercent: 14,
    autoAlpha: 0.2,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
  });

  /* ---------- Hero: floating particles ---------- */
  function heroParticles() {
    const cv = $(".hero__fx");
    const ctx = cv.getContext("2d");
    const mouse = { x: -1e4, y: -1e4 };
    let w = 0;
    let h = 0;
    let parts = [];
    let visible = true;
    const make = (anywhere) => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 10,
      r: Math.random() * 1.7 + 0.4,
      vx: (Math.random() - 0.5) * 0.2,
      vy: -(Math.random() * 0.4 + 0.1),
      a: Math.random() * 0.6 + 0.25,
      t: Math.random() * 6.28,
      violet: Math.random() < 0.7
    });
    const resize = () => {
      if (hero.clientWidth === w && Math.abs(hero.clientHeight - h) < 120) return;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = hero.clientWidth;
      h = hero.clientHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      parts = Array.from({ length: Math.round(Math.min(120, (w * h) / 11000)) }, () => make(true));
    };
    resize();
    addEventListener("resize", resize);
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    });
    hero.addEventListener("pointerleave", () => (mouse.x = mouse.y = -1e4));
    ScrollTrigger.create({ trigger: hero, start: "top bottom", end: "bottom top", onToggle: (s) => (visible = s.isActive) });
    gsap.ticker.add(() => {
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);
      for (const p of parts) {
        p.t += 0.03;
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d = Math.hypot(dx, dy) || 1;
        if (d < 140) {
          const f = (1 - d / 140) * 2.2;
          p.x += (dx / d) * f;
          p.y += (dy / d) * f;
          ctx.strokeStyle = `rgba(185, 140, 255, ${(1 - d / 140) * 0.35})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(mouse.x, mouse.y);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        }
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10 || p.x < -10 || p.x > w + 10) Object.assign(p, make(false));
        const alpha = p.a * (0.55 + 0.45 * Math.sin(p.t));
        const rgb = p.violet ? "170, 120, 255" : "255, 255, 255";
        if (p.r > 1.5) {
          ctx.fillStyle = `rgba(${rgb}, ${alpha * 0.18})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 4, 0, 6.283);
          ctx.fill();
        }
        ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fill();
      }
    });
  }

  /* ---------- Marquees ---------- */
  const marquee = gsap.to(".marquee__track", { xPercent: -50, repeat: -1, duration: 28, ease: "none" });
  gsap.fromTo(".footer__track", { xPercent: -50 }, { xPercent: 0, repeat: -1, duration: 34, ease: "none" });
  ScrollTrigger.create({
    onUpdate: (self) => {
      const v = Math.abs(self.getVelocity());
      gsap.to(marquee, { timeScale: (self.direction === 1 ? 1 : -1) * (1 + Math.min(v / 400, 4)), duration: 0.3, overwrite: true });
      gsap.to(marquee, { timeScale: self.direction === 1 ? 1 : -1, duration: 1, delay: 0.3 });
    }
  });

  /* ---------- Progress bar ---------- */
  gsap.to(".progress span", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

  /* ---------- Section titles ---------- */
  $$("section:not(.hero) .title").forEach((el) => {
    const chars = splitChars(el);
    gsap.from(chars, {
      yPercent: 100,
      autoAlpha: 0,
      rotate: 6,
      duration: 1,
      ease: "expo.out",
      stagger: 0.018,
      scrollTrigger: { trigger: el, start: "top 85%" }
    });
  });

  /* ---------- Featured cards ---------- */
  $$(".card").forEach((card, i) => {
    const media = $(".card__media", card);
    gsap.from(media, {
      clipPath: "inset(100% 0% 0% 0%)",
      duration: 1.3,
      ease: "expo.out",
      delay: (i % 3) * 0.12,
      scrollTrigger: { trigger: card, start: "top 88%" }
    });
    gsap.from($(".card__meta", card), {
      y: 30,
      autoAlpha: 0,
      duration: 1,
      ease: "expo.out",
      delay: (i % 3) * 0.12 + 0.2,
      scrollTrigger: { trigger: card, start: "top 88%" }
    });
    const delay = (i % 3) * 0.12 + 0.45;
    gsap.from($(".card__desc", card), { y: 18, autoAlpha: 0, filter: "blur(6px)", duration: 1, ease: "expo.out", delay, clearProps: "filter", scrollTrigger: { trigger: card, start: "top 88%" } });
    gsap.from($$(".card__tech li", card), { y: 14, scale: 0.6, autoAlpha: 0, duration: 0.7, ease: "back.out(2.4)", stagger: 0.07, delay: delay + 0.2, scrollTrigger: { trigger: card, start: "top 88%" } });
    const cta = $(".card__cta", card);
    if (cta) gsap.from(cta, { yPercent: 180, autoAlpha: 0, duration: 0.9, ease: "back.out(1.8)", delay: delay + 0.3, scrollTrigger: { trigger: card, start: "top 88%" } });
    ScrollTrigger.create({ trigger: card, start: "top 88%", once: true, onEnter: () => gsap.delayedCall(delay - 0.2, () => scramble($(".card__name", card), 0.9)) });
    gsap.fromTo(media, { "--py": "-5%" }, { "--py": "5%", ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } });
    if (finePointer) {
      const rx = gsap.quickTo(media, "rotationX", { duration: 0.6, ease: "power3" });
      const ry = gsap.quickTo(media, "rotationY", { duration: 0.6, ease: "power3" });
      const glare = $(".card__glare", card);
      card.addEventListener("mousemove", (e) => {
        const r = media.getBoundingClientRect();
        const fx = (e.clientX - r.left) / r.width;
        const fy = (e.clientY - r.top) / r.height;
        ry((fx - 0.5) * 12);
        rx((fy - 0.5) * -12);
        glare.style.setProperty("--gx", `${fx * 100}%`);
        glare.style.setProperty("--gy", `${fy * 100}%`);
      });
      card.addEventListener("mouseleave", () => {
        rx(0);
        ry(0);
      });
    }
  });

  // Cards lean with the scroll speed and settle back when scrolling stops.
  if ($(".cards .card")) {
    const lean = gsap.quickTo(".cards", "skewY", { duration: 0.6, ease: "power3" });
    const settle = gsap.delayedCall(0.12, () => lean(0)).pause();
    ScrollTrigger.create({
      trigger: ".cards",
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        lean(gsap.utils.clamp(-3, 3, self.getVelocity() / -400));
        settle.restart(true);
      },
      onToggle: () => lean(0)
    });
  }

  /* ---------- Research and archive rows ---------- */
  const rowEnter = {
    start: "top 92%",
    onEnter: (els) => gsap.from(els, { y: 40, autoAlpha: 0, duration: 0.9, ease: "expo.out", stagger: 0.06 })
  };
  ScrollTrigger.batch(".papers li", rowEnter);
  let rowTriggers = ScrollTrigger.batch(".rows li", rowEnter);

  // render.js fires this after the archive filter changes. The scroll entrance would fight the filter animation, so it stops here.
  document.addEventListener("archive:filter", (e) => {
    if (rowTriggers) {
      rowTriggers.forEach((t) => t.kill());
      rowTriggers = null;
    }
    const shown = e.detail.shown;
    gsap.killTweensOf($$(".rows li"));
    gsap.set($$(".rows li"), { clearProps: "transform,opacity,visibility" });
    gsap.from(shown.slice(0, 12), { y: 26, autoAlpha: 0, duration: 0.7, ease: "expo.out", stagger: 0.035 });
    gsap.fromTo(".archive__count strong", { scale: 1.35, color: "#ffffff" }, { scale: 1, color: "#8b3dff", duration: 0.6, ease: "back.out(2)", clearProps: "color,transform" });
    ScrollTrigger.refresh();
  });

  if (finePointer) {
    const preview = $(".preview");
    const pImg = $("img", preview);
    const pLabel = $("span", preview);
    const px = gsap.quickTo(preview, "x", { duration: 0.6, ease: "power3" });
    const py = gsap.quickTo(preview, "y", { duration: 0.6, ease: "power3" });
    const pr = gsap.quickTo(preview, "rotation", { duration: 0.8, ease: "power3" });
    let lastX = 0;
    gsap.set(preview, { xPercent: 0, yPercent: -50, scale: 0.8, autoAlpha: 0 });
    $$(".row[data-img]").forEach((row) => {
      row.addEventListener("mouseenter", () => {
        pImg.src = row.dataset.img;
        pLabel.textContent = "LIVE";
        gsap.to(preview, { autoAlpha: 1, scale: 1, duration: 0.4, ease: "power3" });
      });
      row.addEventListener("mouseleave", () => gsap.to(preview, { autoAlpha: 0, scale: 0.8, duration: 0.3 }));
    });
    window.addEventListener("mousemove", (e) => {
      px(e.clientX + 40);
      py(e.clientY);
      pr(Math.max(-8, Math.min(8, (e.clientX - lastX) * 0.6)));
      lastX = e.clientX;
    });
  }

  /* ---------- Education, skills, process ---------- */
  gsap.from(".edu li", { y: 30, autoAlpha: 0, duration: 1, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: ".edu", start: "top 85%" } });
  gsap.from(".skills li", { y: 20, autoAlpha: 0, scale: 0.9, duration: 0.7, ease: "back.out(2)", stagger: 0.04, scrollTrigger: { trigger: ".skills", start: "top 85%" } });
  $$(".process li").forEach((li, i) => {
    gsap.fromTo(li, { "--fill": 0 }, { "--fill": 1, duration: 1, ease: "expo.inOut", delay: i * 0.15, scrollTrigger: { trigger: ".process", start: "top 80%" } });
    gsap.from(li.children, { y: 24, autoAlpha: 0, duration: 0.9, ease: "expo.out", stagger: 0.08, delay: i * 0.15 + 0.2, scrollTrigger: { trigger: ".process", start: "top 80%" } });
  });

  /* ---------- Quote ---------- */
  const quoteWords = splitWords($(".quote__text"));
  gsap
    .timeline({ scrollTrigger: { trigger: ".quote", start: "top 75%" } })
    .from(".quote", { scale: 0.94, autoAlpha: 0, duration: 1, ease: "expo.out" })
    .from(quoteWords, { yPercent: 60, autoAlpha: 0, duration: 0.8, ease: "expo.out", stagger: 0.04 }, 0.2)
    .from(".quote__sign", { autoAlpha: 0, x: -30, duration: 1, ease: "expo.out" }, "-=0.4");

  /* ---------- Contact ---------- */
  $$(".contact__big p").forEach((p) => {
    p.innerHTML = `<span style="display:inline-block">${p.innerHTML}</span>`;
  });
  gsap.from(".contact__big span", { yPercent: 105, duration: 1.2, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: ".contact__big", start: "top 85%" } });
  gsap.from([".contact__text", ".contact .btn", ".contact__list li"], { y: 30, autoAlpha: 0, duration: 1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: ".contact__grid", start: "top 85%" } });

  /* ---------- Cursor and magnetic elements ---------- */
  if (finePointer) {
    root.classList.add("has-cursor");
    const cursor = $(".cursor");
    const dx = gsap.quickTo(".cursor__dot", "x", { duration: 0.12, ease: "power3" });
    const dy = gsap.quickTo(".cursor__dot", "y", { duration: 0.12, ease: "power3" });
    const rx = gsap.quickTo(".cursor__ring", "x", { duration: 0.5, ease: "power3" });
    const ry = gsap.quickTo(".cursor__ring", "y", { duration: 0.5, ease: "power3" });
    let shown = false;
    window.addEventListener("mousemove", (e) => {
      if (!shown) {
        shown = true;
        gsap.set([".cursor__dot", ".cursor__ring"], { x: e.clientX, y: e.clientY });
        gsap.to(cursor, { autoAlpha: 1, duration: 0.3 });
      }
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    });
    document.addEventListener("mouseleave", () => gsap.to(cursor, { autoAlpha: 0, duration: 0.3 }));
    document.addEventListener("mouseenter", () => gsap.to(cursor, { autoAlpha: 1, duration: 0.3 }));
    $$("a, button").forEach((el) => {
      const view = el.matches(".card");
      el.addEventListener("mouseenter", () => cursor.classList.add(view ? "is-view" : "is-hover"));
      el.addEventListener("mouseleave", () => cursor.classList.remove("is-view", "is-hover"));
    });

    // Glass panels catch a soft light where the pointer is.
    document.addEventListener(
      "pointermove",
      (e) => {
        const g = e.target.closest && e.target.closest(".glass");
        if (!g) return;
        const r = g.getBoundingClientRect();
        g.style.setProperty("--lx", `${e.clientX - r.left}px`);
        g.style.setProperty("--ly", `${e.clientY - r.top}px`);
      },
      { passive: true }
    );

    $$(".magnetic").forEach((el) => {
      const mx = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
      const my = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        mx((e.clientX - r.left - r.width / 2) * 0.35);
        my((e.clientY - r.top - r.height / 2) * 0.35);
      });
      el.addEventListener("mouseleave", () => {
        mx(0);
        my(0);
      });
    });
  }

  /* ---------- Glass: jelly press ---------- */
  // Pressed glass controls squash and spring back like a drop of liquid.
  $$(".btn, .header__cta, .copy, .skills li, .chip, .lang").forEach((el) => {
    el.addEventListener("pointerdown", () => {
      gsap.fromTo(el, { scaleX: 1.08, scaleY: 0.9 }, { scaleX: 1, scaleY: 1, duration: 0.9, ease: "elastic.out(1, 0.35)", overwrite: "auto" });
    });
  });

  /* ---------- Hero: draggable photo stack ---------- */
  // Dragging is user initiated, so it stays on even when the OS asks for reduced motion.
  function setupPhotoDrag(motion) {
    const frame = $(".hero__frame");
    const photoBox = $(".hero__photo");
    const img = $("[data-photo]");
    const next = $(".hero__next");
    const hint = $(".hero__hint");
    const countEl = $("[data-photo-count]");
    const cursorEl = $(".cursor");
    const cursorText = $(".cursor__ring em");
    const profile = (window.PORTFOLIO || {}).profile || {};
    const photos = profile.photos || [profile.photo];
    const many = photos.length > 1;
    let index = 0;
    let busy = false;
    let drag = null;

    const showCount = () => (countEl.textContent = many ? `${index + 1}/${photos.length}` : "");
    const prepareNext = () => many && (next.src = photos[(index + 1) % photos.length]);
    const threshold = () => Math.min(170, frame.offsetWidth * 0.3);
    showCount();
    prepareNext();
    gsap.set(next, { scale: 0.86, transformOrigin: "50% 100%" });
    frame.classList.add("is-draggable");

    frame.addEventListener("pointerdown", (e) => {
      if (busy || e.button !== 0 || !frame.classList.contains("has-photo")) return;
      // Touch keeps vertical page scroll and only starts dragging on a horizontal swipe.
      drag = {
        id: e.pointerId,
        sx: e.clientX,
        sy: e.clientY,
        dx: 0,
        dy: 0,
        lx: e.clientX,
        ly: e.clientY,
        lt: performance.now(),
        t0: performance.now(),
        vx: 0,
        vy: 0,
        active: e.pointerType !== "touch"
      };
      if (drag.active) beginDrag(e);
    });
    function beginDrag(e) {
      try {
        frame.setPointerCapture(e.pointerId);
      } catch (_) {}
      drag.active = true;
      photoBox.classList.add("is-dragging");
      gsap.killTweensOf(frame);
      gsap.to(frame, { scale: 1.05, duration: 0.4, ease: "power3" });
      gsap.to(hint, { autoAlpha: 0, duration: 0.3 });
      if (many) gsap.set(next, { autoAlpha: 0, scale: 0.86, transformOrigin: "50% 100%" });
    }
    frame.addEventListener("pointermove", (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      drag.dx = e.clientX - drag.sx;
      drag.dy = e.clientY - drag.sy;
      if (!drag.active) {
        if (Math.abs(drag.dx) > 8 && Math.abs(drag.dx) > Math.abs(drag.dy)) beginDrag(e);
        else if (Math.abs(drag.dy) > 8) drag = null;
        return;
      }
      e.preventDefault();
      const now = performance.now();
      const dt = Math.max(1, now - drag.lt);
      drag.vx = drag.vx * 0.6 + ((e.clientX - drag.lx) / dt) * 1000 * 0.4;
      drag.vy = drag.vy * 0.6 + ((e.clientY - drag.ly) / dt) * 1000 * 0.4;
      gsap.set(frame, { x: drag.dx, y: drag.dy });
      if (motion) gsap.to(frame, { rotation: gsap.utils.clamp(-16, 16, drag.vx * 0.012), duration: 0.4, ease: "power3", overwrite: "auto" });
      // The next photo comes forward as the current one moves away.
      if (many) {
        const p = Math.min(1, Math.hypot(drag.dx, drag.dy) / threshold());
        gsap.set(next, { autoAlpha: p * 0.9, scale: 0.86 + 0.1 * p });
      }
      drag.lx = e.clientX;
      drag.ly = e.clientY;
      drag.lt = now;
    });

    const release = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const { active, vx, vy, dx, dy, t0 } = drag;
      drag = null;
      const dist = Math.hypot(dx, dy);
      const tap = e.type === "pointerup" && dist < 6 && performance.now() - t0 < 400;
      if (many && tap) return swap(-1, 0);
      if (!active) return;
      if (many && (dist > threshold() || Math.hypot(vx, vy) > 1100)) {
        const ux = dx + vx * 0.2;
        const uy = dy + vy * 0.2;
        const len = Math.hypot(ux, uy) || 1;
        return swap(ux / len, uy / len);
      }
      springBack();
    };
    frame.addEventListener("pointerup", release);
    frame.addEventListener("pointercancel", release);

    function settle() {
      photoBox.classList.remove("is-dragging");
      gsap.to(hint, { autoAlpha: 1, duration: 0.5, delay: 0.3 });
    }
    function springBack() {
      if (many) gsap.to(next, { autoAlpha: 0, scale: 0.86, duration: 0.4, ease: "power2.out" });
      if (!motion) return gsap.to(frame, { x: 0, y: 0, rotation: 0, scale: 1, duration: 0.5, ease: "power2.out", onComplete: settle });
      gsap.to(frame, { x: 0, y: 0, rotation: 0, scale: 1, duration: 1.7, ease: "elastic.out(1, 0.32)", onComplete: settle });
    }
    // Throw the current photo off screen, bring the next one forward, then swap their sources.
    function swap(ux, uy) {
      busy = true;
      photoBox.classList.add("is-dragging");
      gsap.to(hint, { autoAlpha: 0, duration: 0.2 });
      index = (index + 1) % photos.length;
      const finish = () => {
        img.src = photos[index];
        const ready = img.decode ? img.decode().catch(() => {}) : Promise.resolve();
        ready.then(() => {
          gsap.set(frame, { x: 0, y: 0, rotation: 0, scale: 1, autoAlpha: 1 });
          gsap.set(next, { autoAlpha: 0, scale: 0.86 });
          showCount();
          prepareNext();
          settle();
          busy = false;
        });
      };
      if (!motion) return finish();
      const far = Math.max(innerWidth, innerHeight);
      gsap
        .timeline({ onComplete: finish })
        .to(frame, { x: `+=${ux * far}`, y: `+=${uy * far * 0.6}`, rotation: ux * 40, autoAlpha: 0, duration: 0.6, ease: "power2.in" }, 0)
        .fromTo(next, { autoAlpha: gsap.getProperty(next, "opacity"), scale: gsap.getProperty(next, "scaleX") || 0.86 }, { autoAlpha: 1, scale: 1, duration: 0.75, ease: "back.out(1.7)" }, 0.05);
    }

    if (motion && finePointer) {
      frame.addEventListener("mouseenter", () => {
        cursorText.textContent = T("drag");
        cursorEl.classList.add("is-view");
      });
      frame.addEventListener("mouseleave", () => {
        cursorEl.classList.remove("is-view");
        cursorText.textContent = T("view");
      });
    }
  }

  /* ---------- Mobile menu ---------- */
  function setupMenu() {
    const burger = $(".burger");
    burger.addEventListener("click", () => {
      const open = !$(".nav").classList.contains("is-open");
      $(".nav").classList.toggle("is-open", open);
      $(".header").classList.toggle("menu-open", open);
      burger.setAttribute("aria-expanded", String(open));
    });
    $$(".nav a").forEach((a) => a.addEventListener("click", closeMenu));
  }
  function closeMenu() {
    $(".nav").classList.remove("is-open");
    $(".header").classList.remove("menu-open");
    $(".burger").setAttribute("aria-expanded", "false");
  }
})();
