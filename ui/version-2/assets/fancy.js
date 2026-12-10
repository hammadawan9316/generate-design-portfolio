/* Generate Design — motion layer (GSAP + ScrollTrigger + Lenis, bundled in assets/vendor)
   Everything here is progressive: if the libraries fail or the visitor prefers reduced motion,
   the page stays fully visible and usable. */
{
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const root = document.documentElement;
  const ok = !reduce && window.gsap && window.ScrollTrigger;
  window.FX = { ok, lenis: null };

  /* ---------- page transition curtain ---------- */
  const curtain = document.createElement("div");
  curtain.className = "curtain";
  curtain.innerHTML = '<img class="curtain-mark" src="assets/mark.png" alt="">';
  document.body.append(curtain);

  if (!ok) { root.classList.add("no-fx"); curtain.remove(); }
  else {
    gsap.registerPlugin(ScrollTrigger);
    root.classList.add("fx");

    /* smooth scroll */
    if (window.Lenis) {
      const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
      FX.lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
      document.addEventListener("click", e => {
        const a = e.target.closest('a[href^="#"]');
        if (!a || a.getAttribute("href").length < 2) return;
        const el = document.querySelector(a.getAttribute("href"));
        if (el) { e.preventDefault(); lenis.scrollTo(el, { offset: -70 }); }
      });
    }

    /* curtain out on load */
    gsap.to(curtain, { yPercent: -100, duration: 0.9, ease: "expo.inOut", delay: document.querySelector(".loader") ? 0 : 0.05, onComplete: () => curtain.classList.add("up") });

    /* curtain in on internal navigation */
    document.addEventListener("click", e => {
      const a = e.target.closest("a[href]");
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || /^(mailto|tel|https?):/i.test(href)) return;
      const url = new URL(href, location.href);
      if (url.pathname === location.pathname && url.search === location.search) return;
      e.preventDefault();
      curtain.classList.remove("up");
      gsap.fromTo(curtain, { yPercent: 100 }, { yPercent: 0, duration: 0.7, ease: "expo.inOut", onComplete: () => location.href = href });
    });
    addEventListener("pageshow", e => { if (e.persisted) gsap.set(curtain, { yPercent: -100 }); });

    /* split headings into words that rise into view */
    document.querySelectorAll("[data-split]").forEach(el => {
      const walk = node => [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(w => {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.append(w); return; }
            const o = document.createElement("span"); o.className = "w";
            const i = document.createElement("span"); i.className = "wi"; i.textContent = w;
            o.append(i); frag.append(o);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !n.classList.contains("w")) walk(n);
      });
      walk(el);
      gsap.from(el.querySelectorAll(".wi"), {
        yPercent: 115, rotate: 4, duration: 1.1, ease: "expo.out", stagger: 0.045,
        delay: el.dataset.split === "load" ? 0.35 : 0,
        scrollTrigger: el.dataset.split === "load" ? null : { trigger: el, start: "top 88%" }
      });
    });

    /* clip-path image reveals */
    document.querySelectorAll("[data-reveal-img]").forEach(el => {
      const img = el.querySelector("img");
      const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%" } });
      tl.fromTo(el, { clipPath: "inset(18% 12% 18% 12% round 24px)" }, { clipPath: "inset(0% 0% 0% 0% round 14px)", duration: 1.4, ease: "expo.out" });
      if (img) tl.fromTo(img, { scale: 1.3 }, { scale: 1, duration: 1.6, ease: "expo.out" }, 0);
    });

    /* parallax */
    document.querySelectorAll("[data-speed]").forEach(el => {
      gsap.to(el, { yPercent: () => -12 * parseFloat(el.dataset.speed), ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    });

    /* .rv blocks: GSAP-driven stagger; re-callable for content added later */
    const bindReveal = () => {
      const fresh = [...document.querySelectorAll(".rv:not([data-rb])")];
      fresh.forEach(el => el.dataset.rb = 1);
      if (fresh.length) ScrollTrigger.batch(fresh, { start: "top 92%", onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 1, ease: "expo.out", stagger: 0.07, overwrite: true, onStart() { b.forEach(x => x.classList.add("in")); } }) });
      ScrollTrigger.refresh();
    };
    bindReveal();
    if (window.GD) GD.reveal = bindReveal;
  }

  /* ---------- custom cursor + magnetic buttons (pointer devices only) ---------- */
  if (ok && fine) {
    root.classList.add("has-cursor");
    const dot = document.createElement("div"), ring = document.createElement("div");
    dot.className = "cur-dot"; ring.className = "cur-ring"; ring.innerHTML = "<span></span>";
    document.body.append(dot, ring);
    const label = ring.querySelector("span");
    const xd = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3" }), yd = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3" });
    const xr = gsap.quickTo(ring, "x", { duration: 0.5, ease: "power3" }), yr = gsap.quickTo(ring, "y", { duration: 0.5, ease: "power3" });
    addEventListener("pointermove", e => { xd(e.clientX); yd(e.clientY); xr(e.clientX); yr(e.clientY); root.classList.add("cur-on"); });
    document.addEventListener("pointerleave", () => root.classList.remove("cur-on"));
    document.addEventListener("pointerover", e => {
      const v = e.target.closest("[data-cursor]");
      const l = e.target.closest("a,button,input,textarea,select,label");
      ring.classList.toggle("link", !!(v || l));
    });
    document.addEventListener("pointerdown", () => ring.classList.add("down"));
    document.addEventListener("pointerup", () => ring.classList.remove("down"));

    const magnet = el => {
      const s = parseFloat(el.dataset.magnetic) || 0.35;
      el.addEventListener("pointermove", e => {
        const r = el.getBoundingClientRect();
        gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * s, y: (e.clientY - r.top - r.height / 2) * s, duration: 0.5, ease: "power3" });
      });
      el.addEventListener("pointerleave", () => gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1,.35)" }));
    };
    const bindMagnets = () => document.querySelectorAll(".btn, .btn-g, [data-magnetic]").forEach(el => { if (!el.dataset.mg) { el.dataset.mg = 1; magnet(el); } });
    bindMagnets();
    FX.bindMagnets = bindMagnets;
  }
}
