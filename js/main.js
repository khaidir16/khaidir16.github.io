(() => {
  const root = document.documentElement;
  const body = document.body;
  const loader = document.querySelector(".loader");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  const counts = window.PORTFOLIO_COUNTS || {};

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  setupMenu();

  // Without GSAP or with reduced motion, show the final state with no animation.
  if (!hasGsap || reduced) {
    loader && loader.remove();
    body.classList.remove("is-loading");
    $$("[data-count]").forEach((el) => (el.textContent = counts[el.dataset.count] ?? 0));
    $$(".process li").forEach((li) => li.style.setProperty("--fill", 1));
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
  const heroChars = $$(".hero__word").flatMap(splitChars);
  const frame = $(".hero__frame");
  gsap.set(heroChars, { yPercent: 110 });
  gsap.set(frame, { clipPath: "inset(100% 0% 0% 0%)", scale: 1.08 });
  gsap.set(".hero__big span", { yPercent: 40, autoAlpha: 0 });
  gsap.set([".hero__hello", ".hero__role", ".hero__bio", ".hero__city", ".hero__right", ".scroll-cue"], { autoAlpha: 0, y: 24 });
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

  function heroIntro() {
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.to(".hero__big span", { yPercent: 0, autoAlpha: 1, duration: 1.6 }, 0)
      .to(frame, { clipPath: "inset(0% 0% 0% 0%)", scale: 1, duration: 1.6 }, 0.15)
      .to(".hero__hello", { autoAlpha: 1, y: 0, duration: 1 }, 0.2)
      .to(heroChars, { yPercent: 0, duration: 1.2, stagger: 0.025 }, 0.25)
      .to([".hero__role", ".hero__bio", ".hero__city"], { autoAlpha: 1, y: 0, duration: 1, stagger: 0.1 }, 0.6)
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

  /* ---------- Hero: mouse parallax and scroll ---------- */
  if (finePointer) {
    const wx = gsap.quickTo(".hero__name", "x", { duration: 1.2, ease: "power3" });
    const px = gsap.quickTo(".hero__photo", "x", { duration: 1.4, ease: "power3" });
    const py = gsap.quickTo(".hero__photo", "y", { duration: 1.4, ease: "power3" });
    const gx = gsap.quickTo(".hero__glow", "x", { duration: 2, ease: "power3" });
    $(".hero").addEventListener("mousemove", (e) => {
      const rx = e.clientX / innerWidth - 0.5;
      const ry = e.clientY / innerHeight - 0.5;
      wx(rx * -18);
      px(rx * 22);
      py(ry * 14);
      gx(rx * 80);
    });
  }
  gsap.to(".hero__big", {
    yPercent: 35,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
  });
  gsap.to(".hero__inner", {
    yPercent: 14,
    autoAlpha: 0.2,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true }
  });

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
    if (finePointer) {
      const rx = gsap.quickTo(media, "rotationX", { duration: 0.6, ease: "power3" });
      const ry = gsap.quickTo(media, "rotationY", { duration: 0.6, ease: "power3" });
      card.addEventListener("mousemove", (e) => {
        const r = media.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 10);
        rx(((e.clientY - r.top) / r.height - 0.5) * -10);
      });
      card.addEventListener("mouseleave", () => {
        rx(0);
        ry(0);
      });
    }
  });

  /* ---------- Research and archive rows ---------- */
  [".papers li", ".rows li"].forEach((sel) => {
    ScrollTrigger.batch(sel, {
      start: "top 92%",
      onEnter: (els) => gsap.from(els, { y: 40, autoAlpha: 0, duration: 0.9, ease: "expo.out", stagger: 0.06 })
    });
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
