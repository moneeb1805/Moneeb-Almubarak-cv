/* Portfolio v2 motion and interactions. Libraries: GSAP + ScrollTrigger (gsap.com), Lenis (darkroom.engineering). */
(() => {
  const root = document.documentElement;
  const forceMotion = /[?&]motion=1/.test(location.search);
  if (forceMotion) root.classList.add("force-motion");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches && !forceMotion;
  const hasGsap = !!window.gsap && typeof window.ScrollTrigger === "function";
  const desktop = window.matchMedia("(min-width: 861px)");
  if (hasGsap) gsap.registerPlugin(ScrollTrigger);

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
    if (lenis) lenis.scrollTo(target, { offset: -70 });
    else target.scrollIntoView({ behavior: still ? "auto" : "smooth" });
  };

  /* ---------- Top bar and menu ---------- */
  const bar = document.querySelector(".topbar");
  const onScroll = () => bar.classList.toggle("is-solid", window.scrollY > 40);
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
      const target = id.length > 1 && document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      goTo(target);
    });
  });

  /* ---------- Booking form: email (FormSubmit), WhatsApp, or his calendar ---------- */
  const book = document.getElementById("book-form");
  if (book) {
    const f = book.elements;
    const note = book.querySelector(".book-note");
    const pad = (n) => String(n).padStart(2, "0");
    const t = new Date();
    f.day.min = `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`;
    const cal = book.dataset.calendar;
    const calLink = book.querySelector("[data-cal-link]");
    if (cal && calLink) { calLink.href = cal; calLink.hidden = false; }
    const opt = (sel) => sel.options[sel.selectedIndex].text.trim();
    const check = () => {
      let ok = true;
      [f.name, f.contact].forEach((el) => {
        const bad = !el.value.trim();
        el.toggleAttribute("aria-invalid", bad);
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
        book.reset();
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

  document.querySelector(".lang")?.addEventListener("click", () => window.I18N?.set(root.lang === "ar" ? "en" : "ar"));

  /* ---------- Riyadh clock ---------- */
  const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Riyadh", hour: "2-digit", minute: "2-digit", hour12: false });
  const fmtLocal = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false });
  const tick = () => {
    document.querySelectorAll("[data-clock]").forEach((t) => { t.textContent = fmt.format(new Date()); });
    document.querySelectorAll("[data-clock-local]").forEach((t) => { t.textContent = fmtLocal.format(new Date()); });
  };
  tick();
  setInterval(tick, 15000);
  document.querySelectorAll("[data-year]").forEach((y) => { y.textContent = new Date().getFullYear(); });

  /* ---------- Services accordion ---------- */
  const svcs = Array.from(document.querySelectorAll(".svc"));
  const openSvc = (el) => svcs.forEach((s) => {
    const on = s === el;
    s.classList.toggle("is-open", on);
    s.querySelector(".svc-tab").setAttribute("aria-expanded", String(on));
  });
  svcs.forEach((s) => {
    const tab = s.querySelector(".svc-tab");
    tab.addEventListener("click", () => openSvc(s));
    tab.addEventListener("mouseenter", () => { if (desktop.matches) openSvc(s); });
  });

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
  if (aiText && window.gsap && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const wrapWords = (node) => {
      Array.from(node.childNodes).forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((w) => {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
            const sp = document.createElement("span"); sp.className = "ai-w"; sp.textContent = w; frag.appendChild(sp);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) wrapWords(n);
      });
    };
    wrapWords(aiText);
    const words = aiText.querySelectorAll(".ai-w");
    const srcs = document.querySelectorAll(".ai-src li");
    const play = () => {
      gsap.timeline()
        .fromTo(words, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.045, ease: "power2.out" })
        .fromTo(srcs, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.08 }, "-=0.2");
    };
    new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting && en.intersectionRatio > 0.4) play(); }), { threshold: [0, 0.4] }).observe(document.querySelector(".ai-demo"));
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
      floatCta.classList.toggle("is-on", !seen.get(heroEl) && !seen.get(bookEl));
    }, { threshold: 0.05 });
    [heroEl, bookEl].forEach((el) => el && io.observe(el));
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
  const wave = document.querySelector("[data-wave]");
  const splitWave = () => {
    if (!wave) return;
    const word = wave.textContent.trim();
    if (root.lang === "ar") { wave.textContent = word; return; }
    wave.setAttribute("aria-label", word);
    wave.innerHTML = word.split("").map((c) => `<span class="ch" aria-hidden="true">${c}</span>`).join("");
  };
  splitWave();
  document.addEventListener("beforelangchange", () => { if (wave) wave.textContent = wave.getAttribute("aria-label") || wave.textContent; });
  document.addEventListener("langchange", splitWave);

  /* ---------- Copy phone ---------- */
  const toast = document.querySelector(".toast");
  document.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); } catch (e) { return; }
    toast.textContent = root.lang === "ar" ? "نسخت الرقم" : "Number copied";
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

  /* Hero entrance: lines rise, rule draws, photo settles */
  const tl = gsap.timeline({ defaults: { ease: "expo.out" }, paused: true });
  tl.from(".wordmark", { yPercent: 40, opacity: 0, filter: "blur(18px)", duration: 1.5, clearProps: "filter" }, 0)
    .from(".hero-title .ln > *", { yPercent: 110, filter: "blur(14px)", duration: 1.4, stagger: 0.1, clearProps: "filter" }, 0.2)
    .from(".hero-name, .hero-actions", { y: 18, opacity: 0, duration: 1, stagger: 0.06 }, 0.4)
    .from(".tile", { y: 90, opacity: 0, duration: 1.3, stagger: 0.08 }, 0.45);

  /* Loader: count to 100, lift away, then play the hero */
  const loader = document.querySelector(".loader");
  if (loader && root.classList.contains("is-loading")) {
    const n = loader.querySelector(".loader-n");
    const c = { v: 0 };
    gsap.timeline()
      .to(c, { v: 100, duration: 0.9, ease: "power2.inOut", onUpdate: () => { n.textContent = Math.round(c.v); } })
      .to(loader, { yPercent: -100, duration: 0.8, ease: "expo.inOut" })
      .add(() => { endLoader(); gsap.set(loader, { clearProps: "all" }); tl.play(); }, "-=0.35");
  } else tl.play();

  /* Cursor: a dot that follows the mouse and grows over links */
  const cursor = document.querySelector(".cursor");
  if (cursor && window.matchMedia("(pointer: fine)").matches) {
    const qx = gsap.quickTo(cursor, "x", { duration: 0.35, ease: "power3" });
    const qy = gsap.quickTo(cursor, "y", { duration: 0.35, ease: "power3" });
    window.addEventListener("mousemove", (e) => { root.classList.add("has-cursor"); qx(e.clientX); qy(e.clientY); }, { passive: true });
    document.addEventListener("mouseleave", () => root.classList.remove("has-cursor"));
    document.addEventListener("mouseover", (e) => cursor.classList.toggle("is-big", !!e.target.closest("a, button, summary, select, input, textarea")));
  }

  /* Scramble the role line once */
  const scr = document.querySelector("[data-scramble]");
  if (scr && root.lang !== "ar") {
    const final = scr.textContent;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let f = 0;
    const id = setInterval(() => {
      f += 1;
      scr.textContent = final.split("").map((c, i) => (i < f || c === " " ? c : chars[(i * 7 + f) % chars.length])).join("");
      if (f >= final.length) { clearInterval(id); scr.textContent = final; }
    }, 28);
  }

  /* Photo drifts slower than the page */
  gsap.to(".wordmark", { yPercent: -18, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  /* Everything else rises from below as it enters */
  gsap.utils.toArray("[data-reveal]").forEach((el) => {
    gsap.from(el, { y: 70, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%" } });
  });

  /* Arabic signature: written in from right to left, like a pen */
  const sign = document.querySelector(".lead-sign span");
  if (sign) {
    gsap.from(sign, { clipPath: "inset(0 0 0 100%)", duration: 1.8, ease: "power2.inOut", scrollTrigger: { trigger: sign, start: "top 90%" } });
  }

  /* Big circle: pinned, turns and grows with the scroll, the word in the middle flips */
  const orbitEl = document.querySelector(".orbit");
  if (orbitEl) {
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
  if (rot) {
    const words = rot.dataset.rotEn.split("|");
    const w = rot.querySelector(".rot-w");
    let k = 0;
    setInterval(() => {
      if (document.hidden) return;
      k = (k + 1) % words.length;
      gsap.to(w, { rotationX: 90, yPercent: -30, opacity: 0, duration: 0.35, ease: "power2.in", onComplete: () => {
        w.textContent = words[k];
        gsap.fromTo(w, { rotationX: -90, yPercent: 30, opacity: 0 }, { rotationX: 0, yPercent: 0, opacity: 1, duration: 0.6, ease: "power3.out" });
      } });
    }, 2600);
  }

  /* Headings: words rise in as they enter */
  const splitWords = (el) => {
    el.querySelectorAll(".w").forEach((w) => w.replaceWith(document.createTextNode(w.textContent)));
    el.normalize();
    const walk = (node) => {
      Array.from(node.childNodes).forEach((n) => {
        if (n.nodeType === 3 && n.nodeValue.trim()) {
          const frag = document.createDocumentFragment();
          n.nodeValue.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(part));
            else { const s = document.createElement("span"); s.className = "w"; s.textContent = part; frag.appendChild(s); }
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el);
  };
  const heads = document.querySelectorAll(".reveal-words");
  heads.forEach((h) => {
    splitWords(h);
    gsap.from(h.querySelectorAll(".w"), { yPercent: 60, opacity: 0, duration: 1, ease: "expo.out", stagger: 0.05, scrollTrigger: { trigger: h, start: "top 85%" } });
  });
  document.addEventListener("beforelangchange", () => heads.forEach((h) => {
    h.querySelectorAll(".w").forEach((w) => w.replaceWith(document.createTextNode(w.textContent)));
    h.normalize();
  }));

  /* Marquee speeds up with scroll velocity */
  const tracks = Array.from(document.querySelectorAll(".work .marquee-track"));
  ScrollTrigger.create({
    trigger: ".work", start: "top bottom", end: "bottom top",
    onUpdate: (self) => {
      const boost = Math.min(4, 1 + Math.abs(self.getVelocity()) / 900);
      tracks.forEach((t) => t.getAnimations().forEach((a) => { a.playbackRate = boost; }));
    },
  });
  setInterval(() => tracks.forEach((t) => t.getAnimations().forEach((a) => { a.playbackRate += (1 - a.playbackRate) * 0.25; })), 120);

  /* Services slide up into place */
  const svcMM = gsap.matchMedia();
  svcMM.add("(min-width: 861px)", () => {
    gsap.from(".svc", { yPercent: 18, opacity: 0, duration: 1.1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: ".services", start: "top 80%" } });
  });
  /* Phone: each service card shrinks back as the next one slides over it */
  svcMM.add("(max-width: 860px)", () => {
    svcs.slice(0, -1).forEach((s, k) => {
      gsap.to(s.querySelector(".svc-visual"), { scale: 0.82, opacity: 0.4, transformOrigin: "50% 0%", ease: "none", scrollTrigger: { trigger: svcs[k + 1], start: "top bottom", end: "top 30%", scrub: true } });
    });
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
  if (folds.length) setInterval(() => { if (!document.hidden) fold(folds[fi++ % folds.length]); }, 2200);

  /* Footer heading rises */
  gsap.from(".footer-big", { y: 60, opacity: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: ".footer", start: "top 85%" } });

  document.addEventListener("langchange", () => {
    heads.forEach((h) => { splitWords(h); gsap.set(h.querySelectorAll(".w"), { yPercent: 0, opacity: 1 }); });
    ScrollTrigger.refresh();
  });
})();
