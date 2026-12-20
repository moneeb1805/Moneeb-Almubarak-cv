/* Project wheel: Swiper 14.5 (swiperjs.com, MIT, in vendor/swiper) with its creative effect, so the
   cards turn on an arc. Built from the featured project cards in the page. */
(() => {
  const section = document.getElementById("projects");
  const cards = section ? Array.from(section.querySelectorAll(".feature-card")) : [];
  if (!cards.length || typeof window.Swiper !== "function") return;

  const read = () => cards.map((card) => ({
    img: card.querySelector("img"),
    title: card.querySelector("h3")?.textContent.trim() || "",
    cat: card.querySelector(".feature-cat")?.textContent.trim() || "",
    text: card.querySelector("p:not([class])")?.textContent.trim() || "",
    tags: Array.from(card.querySelectorAll(".tag-row span")).map((t) => t.textContent.trim()),
    link: card.querySelector(".card-link"),
  }));
  let items = read();
  const pad = (n) => String(n).padStart(2, "0");
  const rtl = () => document.documentElement.dir === "rtl";
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const wheel = document.createElement("div");
  wheel.className = "pwheel";
  wheel.innerHTML = `
    <div class="pwheel-stage">
      <div class="pwheel-arc" aria-hidden="true"></div>
      <div class="swiper pwheel-swiper">
        <div class="swiper-wrapper"></div>
      </div>
      <div class="pwheel-nav">
        <button type="button" class="pwheel-prev" aria-label="Previous project">&#8592;</button>
        <span class="pwheel-count"></span>
        <button type="button" class="pwheel-next" aria-label="Next project">&#8594;</button>
      </div>
    </div>
    <div class="pwheel-detail" aria-live="polite">
      <h3 class="pwheel-title"></h3>
      <p class="pwheel-cat"></p>
      <p class="pwheel-text"></p>
      <div class="pwheel-tags"></div>
      <a class="pwheel-link" target="_blank" rel="noopener noreferrer">Visit the project</a>
    </div>
    <div class="pwheel-tabs" role="tablist" aria-label="Projects"></div>`;

  const wrapper = wheel.querySelector(".swiper-wrapper");
  const tabs = wheel.querySelector(".pwheel-tabs");

  items.forEach((it, i) => {
    const slide = document.createElement("div");
    slide.className = "swiper-slide pwheel-card";
    const img = document.createElement("img");
    img.src = it.img?.getAttribute("src") || "";
    img.alt = it.img?.getAttribute("alt") || "";
    img.width = 640; img.height = 400;
    slide.appendChild(img);
    wrapper.appendChild(slide);

    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role", "tab");
    b.textContent = it.title;
    b.addEventListener("click", () => swiper.slideToLoop(i));
    tabs.appendChild(b);
  });

  section.querySelector(".featured-grid").before(wheel);
  section.classList.add("has-wheel");

  function show(i) {
    const it = items[i];
    tabs.querySelectorAll("button").forEach((b, k) => {
      const on = k === i;
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
      if (on) tabs.scrollTo({ left: b.offsetLeft - (tabs.clientWidth - b.clientWidth) / 2, behavior: still ? "auto" : "smooth" });
    });
    wheel.querySelector(".pwheel-count").textContent = `${pad(i + 1)} / ${pad(items.length)}`;
    wheel.querySelector(".pwheel-title").textContent = it.title;
    wheel.querySelector(".pwheel-cat").textContent = it.cat;
    wheel.querySelector(".pwheel-text").textContent = it.text;
    wheel.querySelector(".pwheel-tags").replaceChildren(...it.tags.map((t) => {
      const s = document.createElement("span"); s.textContent = t; return s;
    }));
    const a = wheel.querySelector(".pwheel-link");
    if (it.link) { a.href = it.link.href; a.hidden = false; } else { a.hidden = true; }
  }

  const swiper = new window.Swiper(wheel.querySelector(".pwheel-swiper"), {
    effect: "creative",
    loop: true,
    centeredSlides: true,
    slidesPerView: "auto",
    loopAdditionalSlides: 3,
    grabCursor: true,
    slideToClickedSlide: true,
    watchSlidesProgress: true,
    speed: still ? 0 : 750,
    keyboard: { enabled: true, onlyInViewport: true },
    a11y: { enabled: true, prevSlideMessage: "Previous project", nextSlideMessage: "Next project" },
    navigation: { prevEl: wheel.querySelector(".pwheel-prev"), nextEl: wheel.querySelector(".pwheel-next") },
    creativeEffect: {
      limitProgress: 3,
      perspective: true,
      prev: { translate: ["-74%", "16%", -160], rotate: [0, 0, -13], scale: 0.86, opacity: 0.55, origin: "center bottom" },
      next: { translate: ["74%", "16%", -160], rotate: [0, 0, 13], scale: 0.86, opacity: 0.55, origin: "center bottom" },
    },
    on: { slideChange(s) { show(s.realIndex); } },
  });

  tabs.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    e.key === "ArrowRight" ? swiper.slideNext() : swiper.slidePrev();
    tabs.querySelectorAll("button")[swiper.realIndex].focus();
  });

  if (rtl()) swiper.changeLanguageDirection("rtl");
  show(0);

  document.addEventListener("langchange", () => {
    items = read();
    tabs.querySelectorAll("button").forEach((b, k) => { b.textContent = items[k].title; });
    swiper.changeLanguageDirection(rtl() ? "rtl" : "ltr");
    show(swiper.realIndex);
  });
})();
