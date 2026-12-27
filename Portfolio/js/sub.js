/* Inner pages (all projects, services, each project). Libraries: GSAP with ScrollTrigger and SplitText (gsap.com), Lenis (darkroom.engineering). */
(() => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = !!window.gsap && typeof window.ScrollTrigger === "function";
  if (hasGsap) gsap.registerPlugin(...[window.ScrollTrigger, window.SplitText, window.MorphSVGPlugin].filter(Boolean));

  /* Smooth scroll */
  let lenis = null;
  if (!still && typeof window.Lenis === "function") {
    lenis = new Lenis({ lerp: 0.09, autoRaf: !hasGsap });
    if (hasGsap) { lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
    window.lenis = lenis;
  }
  const goTo = (y) => (lenis ? lenis.scrollTo(y) : window.scrollTo({ top: typeof y === "number" ? y : 0, behavior: still ? "auto" : "smooth" }));

  /* Header: solid after the first screen */
  const bar = document.querySelector(".topbar");
  const onScroll = () => bar && bar.classList.toggle("is-solid", window.scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Clocks */
  const tick = () => {
    document.querySelectorAll("[data-clock-tz]").forEach((t) => {
      t.textContent = new Intl.DateTimeFormat("en-GB", { timeZone: t.dataset.clockTz, hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
    });
  };
  tick();
  setInterval(tick, 15000);

  /* Copy phone or email */
  const toast = document.querySelector(".toast");
  document.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); } catch (e) { return; }
    if (!toast) return;
    toast.textContent = b.dataset.copy.includes("@") ? "Email copied" : "Number copied";
    toast.classList.add("is-on");
    setTimeout(() => toast.classList.remove("is-on"), 1800);
  }));

  /* Back to top */
  document.querySelectorAll("[data-top]").forEach((b) => b.addEventListener("click", () => goTo(0)));

  /* Project pages: arrow keys move between projects */
  const prev = document.querySelector("[data-prev]");
  const next = document.querySelector("[data-next]");
  addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.defaultPrevented || document.activeElement?.closest("a,button,input,textarea,select,[contenteditable],dialog") || document.querySelector("dialog[open]")) return;
    if (e.key === "ArrowRight" && next) location.href = next.href;
    if (e.key === "ArrowLeft" && prev) location.href = prev.href;
  });

  /* Services page: one open at a time */
  const rows = Array.from(document.querySelectorAll(".sv-row"));
  rows.forEach((d) => d.addEventListener("toggle", () => { if (d.open) rows.forEach((o) => { if (o !== d) o.open = false; }); }));

  /* Footer wave word */
  const wave = document.querySelector("[data-wave]:not([data-words])");
  if (wave && window.SplitText && !still) { wave.setAttribute("aria-label", wave.textContent.trim()); SplitText.create(wave, { type: "chars", charsClass: "ch", aria: "none" }); }

  if (!hasGsap || still) { document.documentElement.dataset.motion = "reduced"; return; }
  document.documentElement.dataset.motion = "on";

  /* Reading progress under the header */
  const prog = document.querySelector(".scroll-progress");
  if (prog) gsap.fromTo(prog, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
  const glow = document.querySelector(".topbar-glow");
  if (glow) gsap.fromTo(glow, { backgroundPosition: "0% 50%" }, { backgroundPosition: "100% 50%", ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.6 } });

  /* One entrance: the page title splits into lines and rises */
  const title = document.querySelector("[data-split]");
  if (title && window.SplitText) {
    SplitText.create(title, { type: "lines,words", mask: "lines", autoSplit: true, onSplit: (self) => gsap.from(self.words, { yPercent: 110, duration: 1.1, ease: "expo.out", stagger: 0.04 }) });
  }
  gsap.utils.toArray("[data-reveal]").forEach((el) => {
    gsap.from(el, { y: 24, opacity: 0, duration: 0.65, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 94%", once: true } });
  });
  if (document.querySelector(".pj-did")) gsap.from(".pj-did li", { x: -20, opacity: 0, stagger: 0.08, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".pj-did", start: "top 85%" } });

  /* All projects: the ring of project discs turns as you scroll, the one at the top is named in the middle */
  const ring = document.querySelector(".pw-ring");
  if (ring) gsap.matchMedia().add("(min-width: 768px) and (hover: hover) and (pointer: fine)", () => {
    document.documentElement.classList.add("ring-active");
    const discs = gsap.utils.toArray(".pw-disc");
    const n = discs.length;
    const prevBtn = document.querySelector("[data-pw-prev]");
    const nextBtn = document.querySelector("[data-pw-next]");
    const nameEl = document.querySelector(".pw-name");
    const catEl = document.querySelector(".pw-cat");
    const linkEl = document.querySelector(".pw-open");
    let cur = -1;
    const place = () => {
      const r = ring.offsetWidth / 2;
      discs.forEach((d, i) => {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2;
        gsap.set(d, { x: Math.cos(a) * r, y: Math.sin(a) * r });
      });
    };
    place();
    addEventListener("resize", place);
    const show = (i) => {
      if (i === cur) return;
      cur = i;
      prevBtn.disabled = i === 0;
      nextBtn.disabled = i === n - 1;
      const d = discs[i];
      discs.forEach((o, k) => { o.classList.toggle("is-on", k === i); if (k === i) o.setAttribute("aria-current", "true"); else o.removeAttribute("aria-current"); });
      gsap.fromTo([nameEl, catEl], { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.5, ease: "expo.out", stagger: 0.05, overwrite: true });
      nameEl.textContent = d.dataset.name;
      catEl.textContent = d.dataset.cat;
      linkEl.href = d.getAttribute("href");
      linkEl.setAttribute("aria-label", `Open ${d.dataset.name}`);
    };
    show(0);
    const st = ScrollTrigger.create({
      trigger: ".pw-stage", start: "top top", end: () => `+=${innerHeight * 1.8}`, pin: true, scrub: 0.8, invalidateOnRefresh: true,
      animation: gsap.fromTo(ring, { rotation: 0 }, { rotation: -360 * (n - 1) / n, ease: "none", onUpdate: () => gsap.set(discs, { rotation: -gsap.getProperty(ring, "rotation") }) }),
      onUpdate: (self) => show(Math.round(self.progress * (n - 1))),
    });
    const step = (dir) => {
      const i = Math.max(0, Math.min(n - 1, cur + dir));
      goTo(st.start + (st.end - st.start) * (i / (n - 1)));
    };
    const onPrev = () => step(-1);
    const onNext = () => step(1);
    prevBtn.addEventListener("click", onPrev);
    nextBtn.addEventListener("click", onNext);
    gsap.to(".pw-cue", { opacity: 0, scrollTrigger: { trigger: ".pw-stage", start: "top top", end: "+=200", scrub: true } });
    return () => {
      removeEventListener("resize", place);
      prevBtn.removeEventListener("click", onPrev);
      nextBtn.removeEventListener("click", onNext);
      document.documentElement.classList.remove("ring-active");
      discs.forEach(d => { d.classList.remove("is-on"); d.removeAttribute("aria-current"); });
      prevBtn.disabled = false; nextBtn.disabled = false;
    };
  });

  /* Project list rows slide in */
  ScrollTrigger.batch(".pw-row, .sv-row", { start: "top 96%", once: true, onEnter: (els) => gsap.from(els, { y: 24, opacity: 0, stagger: 0.06, duration: 0.8, ease: "power3.out" }) });

  /* Footer background: the mirrored ribbons change shape slowly while the footer is on screen (GSAP MorphSVG) */
  const ribs = document.querySelectorAll(".rib-l");
  if (ribs.length && window.MorphSVGPlugin) {
    const shapes = [
      "M190 440C150 300 160 170 260 130C360 90 430 200 380 270C340 330 270 300 290 240",
      "M60 400C140 330 180 210 300 190C400 175 430 280 370 320C320 352 260 320 285 265",
      "M150 450C200 330 250 260 330 250C400 245 410 330 360 350C320 366 290 330 310 300",
      "M120 430C110 250 210 120 320 140C410 156 420 290 340 300C280 308 270 230 320 215",
    ];
    const ribTl = gsap.timeline({ repeat: -1, paused: true, defaults: { duration: 3.4, ease: "sine.inOut" } });
    shapes.forEach((d) => ribTl.to(ribs, { morphSVG: d }));
    const ribSvg = document.querySelector(".footer-ribbon svg");
    const breathe = gsap.to(ribSvg, { scaleX: 1.08, y: -18, transformOrigin: "50% 100%", duration: 4.2, ease: "sine.inOut", repeat: -1, yoyo: true, paused: true });
    ScrollTrigger.create({ trigger: ".footer", start: "top bottom", end: "bottom top", onToggle: (self) => { self.isActive ? (ribTl.play(), breathe.play()) : (ribTl.pause(), breathe.pause()); } });
    gsap.from(ribSvg, { yPercent: 35, opacity: 0, ease: "none", scrollTrigger: { trigger: ".footer", start: "top bottom", end: "top 30%", scrub: true } });
  }
  /* Footer middle word changes every few seconds (SplitText) */
  const cyc = document.querySelector("[data-words]");
  if (cyc && window.SplitText) {
    const words = cyc.dataset.words.split("|");
    let wi = 0;
    let sp = SplitText.create(cyc, { type: "chars", charsClass: "ch", aria: "none" });
    setInterval(() => {
      if (document.hidden || !ScrollTrigger.isInViewport(cyc)) return;
      wi = (wi + 1) % words.length;
      gsap.to(sp.chars, { yPercent: -110, opacity: 0, stagger: 0.025, duration: 0.35, ease: "power2.in", onComplete: () => {
        sp.revert();
        cyc.textContent = words[wi];
        sp = SplitText.create(cyc, { type: "chars", charsClass: "ch", aria: "none" });
        gsap.from(sp.chars, { yPercent: 110, opacity: 0, stagger: 0.03, duration: 0.55, ease: "expo.out" });
      } });
    }, 2800);
  }
  /* Footer: lines rise, "together" drifts, clocks and links come in */
  if (document.querySelector(".fb-line")) {
    gsap.from(".fb-line > *", { yPercent: 110, duration: 1.2, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: ".footer", start: "top 80%" } });
    gsap.fromTo(".fb-line--end", { y: 0 }, { y: () => Math.min(innerHeight * 0.14, 120), ease: "none", scrollTrigger: { trigger: ".footer", start: "top 70%", end: "bottom bottom", scrub: true, invalidateOnRefresh: true } });
    gsap.from(".city", { y: 40, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: ".cities", start: "top 90%" } });
    ScrollTrigger.batch(".footer-nav a", { start: "top 95%", onEnter: (els) => gsap.from(els, { opacity: 0, y: 14, stagger: 0.05, duration: 0.7, ease: "power3.out" }) });
    gsap.utils.toArray(".fb-blob").forEach((b, i) => gsap.to(b, { xPercent: "random(-30, 30)", yPercent: "random(-20, 20)", scale: "random(0.8, 1.3)", duration: "random(5, 8)", ease: "sine.inOut", repeat: -1, yoyo: true, repeatRefresh: true, delay: i * 0.6 }));
  }
})();
