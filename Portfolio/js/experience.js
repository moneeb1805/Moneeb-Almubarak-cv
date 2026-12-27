/* Shared, progressively enhanced interactions; no new dependency. */
(() => {
  const root = document.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const precise = matchMedia("(hover: hover) and (pointer: fine)");
  const canMove = () => !reduced.matches && precise.matches;
  const header = document.querySelector(".topbar");
  if (header) {
    const updateOffset = () => root.style.setProperty("--header-height", Math.ceil(header.getBoundingClientRect().height) + "px");
    updateOffset();
    if ("ResizeObserver" in window) new ResizeObserver(updateOffset).observe(header);
    else addEventListener("resize", updateOffset, { passive: true });
  }

  // Local project artwork: use the existing, branded covers, not invented screenshots.
  const covers = document.querySelectorAll("[data-project-cover]");
  if (covers.length && typeof HTMLDialogElement !== "undefined") {
    const dialog = document.createElement("dialog");
    dialog.className = "project-lightbox";
    dialog.setAttribute("aria-label", "Project cover");
    dialog.innerHTML = '<button type="button" class="media-close" aria-label="Close project cover">Close</button><img alt="" width="1200" height="630">';
    document.body.append(dialog);
    const img = dialog.querySelector("img");
    const close = dialog.querySelector("button");
    let opener;
    covers.forEach(button => button.addEventListener("click", () => {
      opener = button;
      const thumb = button.querySelector("img");
      img.src = thumb.src;
      img.alt = thumb.alt;
      dialog.showModal();
      window.lenis?.stop();
      close.focus();
    }));
    close.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("close", () => { window.lenis?.start(); opener?.focus(); });
  }

  // Tactile motion applies only to pointer devices. Native cursor remains available.
  const controls = document.querySelectorAll(".pill, .pj-next-link, .pj-prev-link");
  if (window.gsap) controls.forEach(el => {
    let moveX, moveY;
    el.addEventListener("pointermove", e => {
      if (!canMove() || e.pointerType !== "mouse") return;
      const rect = el.getBoundingClientRect();
      moveX ||= gsap.quickTo(el, "--mag-x", { duration: .25, ease: "power3.out" });
      moveY ||= gsap.quickTo(el, "--mag-y", { duration: .25, ease: "power3.out" });
      moveX(Math.max(-5, Math.min(5, (e.clientX - rect.left - rect.width / 2) * .07)));
      moveY(Math.max(-4, Math.min(4, (e.clientY - rect.top - rect.height / 2) * .07)));
    }, { passive: true });
    el.addEventListener("pointerleave", () => { moveX?.(0); moveY?.(0); });
  });

  // Inner pages use the same cursor language as home.
  if (document.body.classList.contains("sub-page") && window.gsap && canMove()) {
    const cursor = document.createElement("div");
    cursor.className = "cursor"; cursor.setAttribute("aria-hidden", "true");
    document.body.append(cursor);
    const x = gsap.quickTo(cursor, "x", { duration: .28, ease: "power3.out" });
    const y = gsap.quickTo(cursor, "y", { duration: .28, ease: "power3.out" });
    addEventListener("pointermove", e => {
      if (!canMove() || e.pointerType !== "mouse") return;
      root.classList.add("has-cursor");
      x(e.clientX); y(e.clientY);
      cursor.classList.toggle("is-big", !!e.target.closest("a,button,summary"));
    }, { passive: true });
    document.addEventListener("mouseleave", () => root.classList.remove("has-cursor"));
    addEventListener("blur", () => root.classList.remove("has-cursor"));
  }

  // Existing marquee loops become scrollable during keyboard interaction, rather than moving the focused item.
  document.querySelectorAll(".marquee").forEach(el => {
    el.addEventListener("focusin", () => {
      el.classList.add("is-focused");
      requestAnimationFrame(() => document.activeElement?.scrollIntoView({ block: "nearest", inline: "nearest" }));
    });
    el.addEventListener("focusout", e => { if (!el.contains(e.relatedTarget)) el.classList.remove("is-focused"); });
  });

  // A visible anchor on compact screens must never be covered by the fixed header.
  document.querySelector(".skip")?.addEventListener("click", () => {
    const main = document.querySelector("main");
    if (main) { main.setAttribute("tabindex", "-1"); main.focus({ preventScroll: true }); }
  });

  // A single, shallow image movement on the case study keeps its media in view.
  if (window.gsap && window.ScrollTrigger && canMove()) {
    const visual = document.querySelector(".pj-cover img");
    if (visual) gsap.fromTo(visual, { yPercent: -2, scale: 1.045 }, {
      yPercent: 2, scale: 1.045, ease: "none",
      scrollTrigger: { trigger: ".pj-hero", start: "top top", end: "bottom top", scrub: .55 }
    });
  }
})();
