/* Portfolio motion and interactions. Libraries: GSAP with ScrollTrigger, SplitText and Flip (gsap.com), Lenis (darkroom.engineering). */
(() => {
  const root = document.documentElement;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const hasGsap = !!window.gsap && typeof window.ScrollTrigger === "function";
  const desktop = window.matchMedia("(min-width: 861px)");
  if (hasGsap) gsap.registerPlugin(...[window.ScrollTrigger, window.SplitText, window.Flip, window.MorphSVGPlugin].filter(Boolean));

  /* ---------- Smooth scroll ---------- */
  let lenis = null;
  if (!still && typeof window.Lenis === "function") {
    lenis = new Lenis({ lerp: 0.09, autoRaf: !hasGsap });
    if (hasGsap) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }
    window.lenis = lenis;
  }
  const goTo = (target) => {
    if (lenis) lenis.scrollTo(target, { offset: -(bar?.offsetHeight || 72) - 12 });
    else target.scrollIntoView({ behavior: still ? "auto" : "smooth" });
  };

  /* ---------- Top bar and menu ---------- */
  const bar = document.querySelector(".topbar");
  const onScroll = () => bar?.classList.toggle("is-solid", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const menu = document.getElementById("menu");
  const menuBtn = document.querySelector(".menu-btn");
  const setMenu = (open) => {
    menu.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (lenis) open ? lenis.stop() : lenis.start();
    document.body.style.overflow = open ? "hidden" : "";
  };
  menuBtn.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("is-open")) setMenu(false); });

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      const target = id.length > 1 && document.getElementById(id.slice(1));
      if (!target) return;
      e.preventDefault();
      goTo(target);
      if (id !== location.hash) history.pushState(null, "", id);
      if (a.classList.contains("skip")) { target.setAttribute("tabindex", "-1"); target.focus({ preventScroll: true }); }
    });
  });

  /* ---------- Booking form: email (FormSubmit), WhatsApp, or his calendar ---------- */
  const book = document.getElementById("book-form");
  if (book) {
    const f = book.elements;
    const note = book.querySelector(".book-note");
    note.setAttribute("role", "status");
    const pad = (n) => String(n).padStart(2, "0");
    const t = new Date();
    f.day.min = `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`;
    const cal = book.dataset.calendar;
    const calLink = book.querySelector("[data-cal-link]");
    if (cal && calLink) { calLink.href = cal; calLink.hidden = false; }
    try { const saved = JSON.parse(sessionStorage.getItem("mm-book") || "{}"); Object.keys(saved).forEach((k) => { if (f[k] && saved[k]) f[k].value = saved[k]; }); } catch (e) {}
    book.addEventListener("input", () => { try { sessionStorage.setItem("mm-book", JSON.stringify({ name: f.name.value, contact: f.contact.value, note: f.note.value })); } catch (e) {} });
    const opt = (sel) => sel.options[sel.selectedIndex].text.trim();
    const check = () => {
      let ok = true;
      [f.name, f.contact].forEach((el) => {
        const v = el.value.trim();
        const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phone = /^\+?[\d\s().-]+$/;
        const bad = !v || (el === f.contact && !(email.test(v) || (phone.test(v) && v.replace(/\D/g, "").length >= 7 && v.replace(/\D/g, "").length <= 15)));
        if (bad) el.setAttribute("aria-invalid", "true"); else el.removeAttribute("aria-invalid");
        let err = el.parentElement.querySelector(".field-err");
        if (bad && !err) { err = document.createElement("span"); err.className = "field-err"; err.id = `${el.name}-err`; el.parentElement.append(err); el.setAttribute("aria-describedby", err.id); }
        if (err) err.textContent = bad ? (el === f.name ? "Add your name so I know who to reply to." : "Add an email or a phone number I can reply to.") : "";
        if (bad && ok) { el.focus(); ok = false; }
      });
      return ok;
    };
    const data = () => ({
      name: f.name.value.trim(), contact: f.contact.value.trim(), service: opt(f.service),
      day: f.day.value || "Any day", time: opt(f.time), note: f.note.value.trim(),
    });
    const say = (msg, cls) => { note.textContent = msg; note.className = `book-note ${cls || ""}`; };
    book.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!check()) return;
      const d = data();
      const btn = book.querySelector('[type="submit"]');
      btn.disabled = true;
      say("Sending...");
      try {
        const r = await fetch(`https://formsubmit.co/ajax/${book.dataset.mail}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ _subject: `Call request from ${d.name}`, _template: "table", _captcha: "false", ...d }),
        });
        if (!r.ok) throw new Error(String(r.status));
        const result = await r.json();
        if (result.success !== true && result.success !== "true") throw new Error("Form submission was not confirmed");
        book.reset();
        try { sessionStorage.removeItem("mm-book"); } catch (e) {}
        say("Thanks, your request is sent. I'll reply soon to confirm the time.", "is-ok");
      } catch (err) {
        say("It didn't send. You can use WhatsApp instead.", "is-err");
      } finally { btn.disabled = false; }
    });
    book.querySelector("[data-wa]")?.addEventListener("click", () => {
      if (!check()) return;
      const d = data();
      const lines = [`Hi Moneeb, this is ${d.name}.`, `I'd like to book a call about: ${d.service}.`, `A good time for me: ${d.day}, ${d.time}.`, `You can reach me at ${d.contact}.`];
      if (d.note) lines.push(d.note);
      window.open(`https://wa.me/966597669464?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
    });
  }

  /* ---------- Riyadh clock ---------- */
  const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Riyadh", hour: "2-digit", minute: "2-digit", hour12: false });
  const tick = () => {
    document.querySelectorAll("[data-clock]").forEach((t) => { t.textContent = fmt.format(new Date()); });
    document.querySelectorAll("[data-clock-tz]").forEach((t) => {
      t.textContent = new Intl.DateTimeFormat("en-GB", { timeZone: t.dataset.clockTz, hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
    });
  };
  tick();
  setInterval(tick, 15000);
  document.querySelectorAll("[data-year]").forEach((y) => { y.textContent = new Date().getFullYear(); });

  /* ---------- Services accordion ---------- */
  const svcs = Array.from(document.querySelectorAll(".svc"));
  let playAi = null;
  const openSvc = (el) => {
    const was = el.classList.contains("is-open");
    svcs.forEach((s) => {
      const on = s === el;
      s.classList.toggle("is-open", on);
      s.querySelector(".svc-tab").setAttribute("aria-expanded", String(!desktop.matches || on));
    });
    if (!was && playAi && el.querySelector("[data-ai-type]")) playAi();
    syncServices();
  };
  svcs.forEach((s) => {
    const tab = s.querySelector(".svc-tab");
    tab.addEventListener("click", () => openSvc(s));
    tab.addEventListener("mouseenter", () => { if (desktop.matches && fine.matches) openSvc(s); });
  });

  const syncServices = () => svcs.forEach(s => {
    const tab = s.querySelector(".svc-tab");
    tab.setAttribute("aria-expanded", String(!desktop.matches || s.classList.contains("is-open")));
    tab.tabIndex = desktop.matches && !s.classList.contains("is-open") ? 0 : -1;
  });
  desktop.addEventListener("change", syncServices);
  syncServices();

  /* ---------- Contact dropdown ---------- */
  const cBtn = document.querySelector(".contact-wrap .topnav-cta");
  const cPop = document.getElementById("contact-pop");
  if (cBtn && cPop) {
    const setPop = (open) => { cPop.hidden = !open; cBtn.setAttribute("aria-expanded", String(open)); };
    cBtn.addEventListener("click", (e) => { e.stopPropagation(); setPop(cPop.hidden); });
    cPop.addEventListener("click", (e) => { if (e.target.closest("a")) setPop(false); });
    document.addEventListener("click", (e) => { if (!cPop.hidden && !e.target.closest(".contact-wrap")) setPop(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !cPop.hidden) { setPop(false); cBtn.focus(); } });
  }

  /* ---------- Services dropdown: grouped list, each item opens its service ---------- */
  const sBtn = document.querySelector(".svc-wrap .topnav-btn");
  const sPop = document.getElementById("svc-pop");
  if (sBtn && sPop) {
    const setS = (open) => { sPop.hidden = !open; sBtn.setAttribute("aria-expanded", String(open)); };
    sBtn.addEventListener("click", (e) => { e.stopPropagation(); setS(sPop.hidden); });
    sPop.querySelectorAll("[data-svc]").forEach((a) => a.addEventListener("click", () => {
      const li = document.querySelector(".svc--" + a.dataset.svc);
      setS(false);
      if (li) openSvc(li);
    }));
    document.addEventListener("click", (e) => { if (!sPop.hidden && !e.target.closest(".svc-wrap")) setS(false); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !sPop.hidden) { setS(false); sBtn.focus(); } });
  }

  /* ---------- SEO card: the example AI answer writes itself in, word by word, each time it shows ---------- */
  const aiText = document.querySelector("[data-ai-type]");
  if (aiText && window.gsap && window.SplitText && !still) {
    const words = SplitText.create(aiText, { type: "words" }).words;
    const srcs = document.querySelectorAll(".ai-src li");
    const play = () => {
      gsap.timeline()
        .fromTo(words, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.045, ease: "power2.out" })
        .fromTo(srcs, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.08 }, "-=0.2");
    };
    playAi = play;
    const seoCard = aiText.closest(".svc");
    if (window.ScrollTrigger) ScrollTrigger.create({ trigger: ".ai-demo", start: "top 75%", end: "bottom 25%",
      onEnter: () => (seoCard.classList.contains("is-open") || !desktop.matches) && play(), onEnterBack: () => (seoCard.classList.contains("is-open") || !desktop.matches) && play() });
  }

  /* ---------- Floating call button: after the hero, hidden at the booking form ---------- */
  const floatCta = document.querySelector(".float-cta");
  const heroEl = document.querySelector(".hero");
  const bookEl = document.getElementById("book");
  const footEl = document.querySelector(".footer");
  if (floatCta && "IntersectionObserver" in window) {
    const seen = new Map();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => seen.set(e.target, e.isIntersecting));
      floatCta.classList.toggle("is-on", !seen.get(heroEl) && !seen.get(bookEl) && !seen.get(footEl));
    }, { threshold: 0.05 });
    [heroEl, bookEl, footEl].forEach((el) => el && io.observe(el));
  }

  /* ---------- Process steps ---------- */
  const labels = Array.from(document.querySelectorAll(".process-labels li"));
  const steps = Array.from(document.querySelectorAll(".pstep"));
  const roll = document.querySelector(".dcol--roll");
  let stepNow = -1;
  const showStep = (i) => {
    if (i === stepNow) return;
    stepNow = i;
    labels.forEach((l, k) => l.classList.toggle("is-on", k === i));
    steps.forEach((s, k) => s.classList.toggle("is-on", k === i));
    if (roll) roll.style.transform = `translateY(${-i * 0.8}em)`;
  };

  /* ---------- Footer wave word ---------- */
  const wave = document.querySelector("[data-wave]:not([data-words])");
  if (wave && window.SplitText && !still) {
    wave.setAttribute("aria-label", wave.textContent.trim());
    SplitText.create(wave, { type: "chars", charsClass: "ch", aria: "none" });
  }

  /* ---------- Back to top ---------- */
  document.querySelectorAll("[data-top]").forEach((b) => b.addEventListener("click", () => (lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: still ? "auto" : "smooth" }))));

  /* ---------- Questions: one answer open at a time, opening is animated ---------- */
  const faqs = Array.from(document.querySelectorAll(".faq details"));
  faqs.forEach((d) => {
    const sum = d.querySelector("summary");
    const body = d.querySelector("p");
    sum.addEventListener("click", (e) => {
      if (still || !hasGsap) { if (!d.open) faqs.forEach((o) => { if (o !== d) o.open = false; }); return; }
      e.preventDefault();
      gsap.killTweensOf(body);
      if (d.open) { gsap.to(body, { height: 0, opacity: 0, duration: 0.35, ease: "power2.inOut", onComplete: () => { d.open = false; gsap.set(body, { clearProps: "all" }); } }); return; }
      faqs.forEach((o) => { if (o !== d && o.open) { const p = o.querySelector("p"); gsap.killTweensOf(p); gsap.to(p, { height: 0, opacity: 0, duration: 0.35, ease: "power2.inOut", onComplete: () => { o.open = false; gsap.set(p, { clearProps: "all" }); } }); } });
      d.open = true;
      gsap.from(body, { height: 0, opacity: 0, duration: 0.5, ease: "expo.out", clearProps: "all" });
    });
  });

  /* ---------- Copy phone ---------- */
  const toast = document.querySelector(".toast");
  document.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); } catch (e) { if (toast) { toast.textContent = "Clipboard unavailable"; toast.classList.add("is-on"); setTimeout(() => toast.classList.remove("is-on"), 1800); } return; }
    if (!toast) return;
    toast.textContent = b.dataset.copy.includes("@") ? "Email copied" : "Number copied";
    toast.classList.add("is-on");
    setTimeout(() => toast.classList.remove("is-on"), 1800);
  }));

  /* ---------- Flip cards ---------- */
  const FAV = (d) => `https://www.google.com/s2/favicons?domain=${d}&sz=128`;
  const foldItems = [
    { name: "Exemplar Center", logo: FAV("exemplarcenter.com"), bg: "#003e8f", fg: "#fff" },
    { name: "Mustakbal Clean Tech", logo: FAV("mustakbalct.com"), bg: "#add0ff", fg: "#14243a" },
    { name: "Full House", logo: FAV("fullhouse.sa"), bg: "#ffd482", fg: "#14243a" },
    { name: "PARTiC", short: "P", bg: "#fff3dc", fg: "#8f5e01" },
    { name: "AI Support Assistant", short: "AI", bg: "#dbe9ff", fg: "#003e8f" },
    { name: "Real-Time Messaging", short: "RT", bg: "#fff3dc", fg: "#8f5e01" },
    { name: "XR Network Monitor", short: "XR", bg: "#cfe1ff", fg: "#003e8f" },
    { name: "Solar Tracking System", short: "ST", bg: "#ffe7b5", fg: "#4f3b15" },
  ];
  const foldHTML = (it) => `<div class="fl-in" style="background:${it.bg};color:${it.fg}">${it.logo ? `<img src="${it.logo}" alt="" referrerpolicy="no-referrer" />` : `<span class="fl-short">${it.short}</span>`}<span class="fl-name">${it.name}</span></div>`;
  const folds = Array.from(document.querySelectorAll(".fold")).map((el, i) => {
    el.innerHTML = '<div class="fl-half fl-top"></div><div class="fl-half fl-bot"></div><div class="fl-flap fl-flap-top"></div><div class="fl-flap fl-flap-bot"></div>';
    const parts = ["fl-top", "fl-bot", "fl-flap-top", "fl-flap-bot"].map((c) => el.querySelector(`.${c}`));
    parts.forEach((p) => { p.innerHTML = foldHTML(foldItems[i]); });
    parts[3].style.transform = "rotateX(90deg)";
    return { el, parts, at: i, busy: false };
  });
  let foldNext = folds.length;
  const fold = (f) => {
    if (f.busy) return;
    const cur = foldItems[f.at];
    const nxt = foldItems[foldNext % foldItems.length];
    f.at = foldNext % foldItems.length;
    foldNext += 1;
    const [top, bot, flapTop, flapBot] = f.parts;
    if (!window.gsap || still) { f.parts.forEach((p) => { p.innerHTML = foldHTML(nxt); }); return; }
    f.busy = true;
    top.innerHTML = foldHTML(nxt);
    flapTop.innerHTML = foldHTML(cur);
    flapBot.innerHTML = foldHTML(nxt);
    gsap.set(flapTop, { rotationX: 0 });
    gsap.set(flapBot, { rotationX: 90 });
    gsap.timeline({ onComplete: () => {
      bot.innerHTML = foldHTML(nxt);
      flapTop.innerHTML = foldHTML(nxt);
      gsap.set(flapBot, { rotationX: 90 });
      f.busy = false;
    } })
      .to(flapTop, { rotationX: -90, duration: 0.32, ease: "power2.in" })
      .to(flapBot, { rotationX: 0, duration: 0.42, ease: "bounce.out" });
  };
  folds.forEach((f) => f.el.addEventListener("click", () => fold(f)));

  /* ---------- Rolling stats ---------- */
  const stats = document.querySelectorAll("strong[data-count]");

  const endLoader = () => root.classList.remove("is-loading");
  if (!hasGsap || still) {
    endLoader();
    showStep(0);
    root.dataset.motion = hasGsap ? "reduced" : "no-gsap";
    return;
  }
  root.dataset.motion = "on";

  /* Hero entrance: the headline lines rise, then the buttons and tiles */
  const tl = gsap.timeline({ defaults: { ease: "expo.out" }, paused: true });
  tl.from(".hero-title .ln > *", { yPercent: 110, filter: "blur(14px)", duration: 0.85, stagger: 0.075, clearProps: "filter" }, 0)
    .from(".hero-name, .hero-actions", { y: 18, opacity: 0, duration: 1, stagger: 0.06 }, 0.2)
    .from(".tile", { y: 90, opacity: 0, duration: 0.8, stagger: 0.055 }, 0.25);

  /* Loader: the name is brushed in as the page really loads (fonts, then everything else),
     then it flies into its place in the hero with GSAP Flip */
  const loader = document.querySelector(".loader");
  const wm = document.querySelector(".wordmark .wm-text");
  if (loader && root.classList.contains("is-loading")) {
    const n = loader.querySelector(".loader-n");
    const name = loader.querySelector(".loader-name");
    const prog = { v: 0 };
    let target = 8;
    gsap.set(name, { animation: "none", clipPath: "inset(-20% 100% -20% -10%)" });
    const draw = () => { n.textContent = Math.round(prog.v); gsap.set(name, { clipPath: `inset(-20% ${100 - prog.v}% -20% -10%)` }); };
    let finished = false;
    const chase = () => gsap.to(prog, { v: target, duration: target === 100 ? 0.5 : 0.6, ease: "power2.out", overwrite: true, onUpdate: draw,
      onComplete: () => { if (target === 100 && !finished) { finished = true; finish(); } } });
    const step = (v) => { if (v > target) { target = v; chase(); } };
    chase();
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => step(55));
    const loaded = new Promise((r) => (document.readyState === "complete" ? r() : window.addEventListener("load", r, { once: true })));
    const capped = new Promise((r) => setTimeout(r, 1800));
    Promise.race([loaded, capped]).then(() => step(100));
    function finish() {
      const done = () => { endLoader(); gsap.set([loader, name], { clearProps: "all" }); if (wm) gsap.set(wm, { opacity: 1 }); };
      const r = wm && wm.getBoundingClientRect();
      const inView = r && r.bottom > 0 && r.top < innerHeight;
      let flew = false;
      if (window.Flip && inView) {
        try {
          gsap.set(wm, { opacity: 0 });
          gsap.timeline({ onComplete: done })
            .to(n, { opacity: 0, duration: 0.25 }, 0)
            .add(Flip.fit(name, wm, { duration: 0.65, ease: "expo.inOut", scale: true }), 0.1)
            .to(loader, { backgroundColor: "rgba(244, 247, 252, 0)", duration: 0.55, ease: "power2.inOut" }, 0.2)
            .add(() => tl.play(), 0.38);
          flew = true;
        } catch (err) { gsap.set(wm, { opacity: 1 }); }
      }
      if (!flew) {
        gsap.timeline({ onComplete: done })
          .to(loader, { yPercent: -100, duration: 0.8, ease: "expo.inOut" })
          .add(() => tl.play(), "-=0.35");
      }
    }
  } else {
    gsap.from(".wordmark", { yPercent: 30, opacity: 0, duration: 1.3, ease: "expo.out" });
    tl.play();
  }
  /* Safety net: if anything above stalls, show the page anyway */
  setTimeout(() => { if (!tl.isActive() && tl.progress() === 0) { endLoader(); if (wm) gsap.set(wm, { opacity: 1 }); tl.play(); } }, 6000);

  /* Cursor: a dot that follows the mouse and grows over links */
  const cursor = document.querySelector(".cursor");
  if (cursor && fine.matches) {
    const qx = gsap.quickTo(cursor, "x", { duration: 0.35, ease: "power3" });
    const qy = gsap.quickTo(cursor, "y", { duration: 0.35, ease: "power3" });
    window.addEventListener("mousemove", (e) => { root.classList.add("has-cursor"); qx(e.clientX); qy(e.clientY); }, { passive: true });
    document.addEventListener("mouseleave", () => root.classList.remove("has-cursor"));
    window.addEventListener("blur", () => root.classList.remove("has-cursor"));
    document.addEventListener("mouseover", (e) => cursor.classList.toggle("is-big", !!e.target.closest("a, button, summary, select, input, textarea")));
  }

  /* Photo drifts slower than the page */
  gsap.to(".wordmark", { yPercent: -18, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  /* Everything else rises from below as it enters */
  gsap.utils.toArray("[data-reveal]").forEach((el) => {
    gsap.from(el, { y: 28, opacity: 0, duration: 0.65, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 94%", once: true } });
  });

  /* Arabic signature: written in from right to left, like a pen */
  const sign = document.querySelector(".lead-sign span");
  if (sign) {
    gsap.from(sign, { clipPath: "inset(0 0 0 100%)", duration: 1.8, ease: "power2.inOut", scrollTrigger: { trigger: sign, start: "top 90%" } });
  }

  /* Big circle: pinned, turns and grows with the scroll, the word in the middle flips */
  const orbitEl = document.querySelector(".orbit");
  if (orbitEl && desktop.matches) {
    const oWords = ["Websites", "ERP", "AI agents", "Brands", "Ads", "SEO"];
    const oSpan = orbitEl.querySelector(".orbit-word span");
    let oNow = 0;
    const setWord = (i) => {
      if (i === oNow) return;
      oNow = i;
      gsap.to(oSpan, { rotationX: 90, opacity: 0, duration: 0.25, ease: "power2.in", overwrite: true, onComplete: () => {
        oSpan.textContent = oWords[i];
        gsap.fromTo(oSpan, { rotationX: -90, opacity: 0 }, { rotationX: 0, opacity: 1, duration: 0.45, ease: "power3.out" });
      } });
    };
    gsap.timeline({ scrollTrigger: { trigger: orbitEl, start: "top top", end: () => `+=${window.innerHeight * 2}`, pin: true, scrub: 0.8, invalidateOnRefresh: true,
      onUpdate: (self) => setWord(Math.min(oWords.length - 1, Math.floor(self.progress * oWords.length))) } })
      .fromTo(".orbit-ring", { rotation: -40, scale: 0.55 }, { rotation: 320, scale: 1.12, ease: "none" }, 0)
      .fromTo(".orbit-line--in", { rotation: 0, transformOrigin: "50% 50%" }, { rotation: -360, ease: "none" }, 0);
  }

  /* Rotating word in the headline */
  const rot = document.querySelector(".rot");
  if (rot && desktop.matches) {
    const words = rot.dataset.rotEn.split("|");
    const w = rot.querySelector(".rot-w");
    let k = 0;
    setInterval(() => {
      if (!desktop.matches || document.hidden || !ScrollTrigger.isInViewport(rot)) return;
      k = (k + 1) % words.length;
      gsap.to(w, { rotationX: 90, yPercent: -30, opacity: 0, duration: 0.35, ease: "power2.in", onComplete: () => {
        w.textContent = words[k];
        gsap.fromTo(w, { rotationX: -90, yPercent: 30, opacity: 0 }, { rotationX: 0, yPercent: 0, opacity: 1, duration: 0.6, ease: "power3.out" });
      } });
    }, 2600);
  }

  /* Headings: words rise in as they enter */
  if (window.SplitText) document.querySelectorAll(".reveal-words").forEach((h) => {
    SplitText.create(h, { type: "words", wordsClass: "w", autoSplit: true, onSplit: (self) =>
      gsap.from(self.words, { yPercent: 60, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.05, scrollTrigger: { trigger: h, start: "top 85%" } }) });
  });

  /* Marquee speeds up with scroll velocity */
  const tracks = Array.from(document.querySelectorAll(".work .marquee-track"));
  ScrollTrigger.create({
    trigger: ".work", start: "top bottom", end: "bottom top",
    onUpdate: (self) => {
      const boost = Math.min(1.8, 1 + Math.abs(self.getVelocity()) / 2200);
      tracks.forEach((t) => t.getAnimations().forEach((a) => { a.playbackRate = boost; }));
    },
  });
  setInterval(() => tracks.forEach((t) => t.getAnimations().forEach((a) => { a.playbackRate += (1 - a.playbackRate) * 0.25; })), 120);

  /* Services slide up into place */
  const svcMM = gsap.matchMedia();
  svcMM.add("(min-width: 861px)", () => {
    gsap.from(".svc", { yPercent: 18, opacity: 0, duration: 1.1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: ".services", start: "top 80%" } });
  });
  /* Process: pinned on desktop, each slice of scroll shows one step */
  const mm = gsap.matchMedia();
  mm.add("(min-width: 861px)", () => {
    showStep(0);
    ScrollTrigger.create({
      trigger: ".process", start: "top top", end: () => `+=${window.innerHeight * 2.6}`, pin: true, scrub: true, invalidateOnRefresh: true,
      onUpdate: (self) => showStep(Math.min(steps.length - 1, Math.floor(self.progress * steps.length))),
    });
  });
  mm.add("(max-width: 860px)", () => showStep(0));

  /* Stats count up */
  stats.forEach((el) => {
    const end = Number(el.dataset.count);
    const obj = { v: 0 };
    gsap.to(obj, { v: end, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 90%" }, onUpdate: () => { el.textContent = `${Math.round(obj.v)}+`; } });
  });

  /* Flip cards turn on their own every few seconds */
  let fi = 0;
  if (folds.length) setInterval(() => { if (!document.hidden && ScrollTrigger.isInViewport(folds[0].el)) fold(folds[fi++ % folds.length]); }, 2200);

  /* Footer: the three lines rise out of their masks, then "together" drifts down as you keep scrolling */
  gsap.from(".fb-line > *", { yPercent: 110, duration: 1.2, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: ".footer", start: "top 80%" } });
  gsap.fromTo(".fb-line--end", { y: 0 }, { y: () => Math.min(innerHeight * 0.14, 120), ease: "none", scrollTrigger: { trigger: ".footer", start: "top 70%", end: "bottom bottom", scrub: true, invalidateOnRefresh: true } });
  gsap.from(".city", { y: 40, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: ".cities", start: "top 90%" } });
  ScrollTrigger.batch(".footer-nav a", { start: "top 95%", onEnter: (els) => gsap.from(els, { opacity: 0, y: 14, stagger: 0.05, duration: 0.7, ease: "power3.out" }) });
  /* Soft colour blobs drift and breathe behind the footer */
  gsap.utils.toArray(".fb-blob").forEach((b, i) => {
    gsap.to(b, { xPercent: "random(-30, 30)", yPercent: "random(-20, 20)", scale: "random(0.8, 1.3)", duration: "random(5, 8)", ease: "sine.inOut", repeat: -1, yoyo: true, repeatRefresh: true, delay: i * 0.6 });
  });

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
  /* Thin progress line under the header */
  const prog = document.querySelector(".scroll-progress");
  if (prog) gsap.fromTo(prog, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
  /* The nav marks the section you are in */
  [["#about", ".topnav > a[href='#about']"], ["#work", ".topnav > a[href='#work']"], ["#services", ".topnav .topnav-btn"]].forEach(([sec, link]) => {
    const l = document.querySelector(link);
    if (l && document.querySelector(sec)) ScrollTrigger.create({ trigger: sec, start: "top 50%", end: "bottom 50%", onToggle: (self) => l.classList.toggle("is-here", self.isActive) });
  });
  /* Header: compacts after the hero, and its glow shifts colour with how far down the page you are */
  const glow = document.querySelector(".topbar-glow");
  if (glow) gsap.fromTo(glow, { backgroundPosition: "0% 50%" }, { backgroundPosition: "100% 50%", ease: "none", scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.6 } });

})();
