/* Project wheel: builds an arc dial from the featured project cards. */
(() => {
  const section = document.getElementById("projects");
  const cards = section ? Array.from(section.querySelectorAll(".feature-card")) : [];
  if (!cards.length) return;

  const read = () => cards.map((card) => ({
    img: card.querySelector("img"),
    title: card.querySelector("h3")?.textContent.trim() || "",
    cat: card.querySelector(".feature-cat")?.textContent.trim() || "",
    text: card.querySelector("p:not([class])")?.textContent.trim() || "",
    tags: Array.from(card.querySelectorAll(".tag-row span")).map((t) => t.textContent.trim()),
    link: card.querySelector(".card-link"),
  }));
  let items = read();

  const STEP = 22; // degrees between projects on the ring
  const pad = (n) => String(n).padStart(2, "0");

  const wheel = document.createElement("div");
  wheel.className = "pwheel";
  wheel.innerHTML = `
    <div class="pwheel-viewport">
      <div class="pwheel-pointer" aria-hidden="true"><span></span><b class="pwheel-num">01</b></div>
      <div class="pwheel-ring" aria-hidden="true"></div>
    </div>
    <div class="pwheel-detail" aria-live="polite">
      <p class="pwheel-count"></p>
      <h3 class="pwheel-title"></h3>
      <p class="pwheel-cat"></p>
      <p class="pwheel-text"></p>
      <div class="pwheel-tags"></div>
      <a class="pwheel-link" target="_blank" rel="noopener noreferrer">Visit the project</a>
    </div>
    <div class="pwheel-tabs" role="tablist" aria-label="Projects"></div>`;

  const ring = wheel.querySelector(".pwheel-ring");
  const tabs = wheel.querySelector(".pwheel-tabs");

  for (let k = 0; k < 360 / 3; k++) {
    const t = document.createElement("i");
    t.className = k % 5 === 0 ? "tick tick--long" : "tick";
    t.style.setProperty("--a", `${k * 3}deg`);
    ring.appendChild(t);
  }

  items.forEach((it, i) => {
    const slot = document.createElement("div");
    slot.className = "pwheel-slot";
    slot.style.setProperty("--a", `${i * STEP}deg`);
    const img = document.createElement("img");
    img.src = it.img?.getAttribute("src") || "";
    img.alt = "";
    img.loading = "lazy";
    slot.appendChild(img);
    ring.appendChild(slot);

    const b = document.createElement("button");
    b.type = "button";
    b.role = "tab";
    b.textContent = it.title;
    b.addEventListener("click", () => select(i));
    tabs.appendChild(b);
  });

  let current = 0;
  function select(i) {
    current = (i + items.length) % items.length;
    const it = items[current];
    ring.style.setProperty("--turn", `${-current * STEP}deg`);
    ring.querySelectorAll(".pwheel-slot").forEach((s, k) => s.classList.toggle("is-active", k === current));
    tabs.querySelectorAll("button").forEach((b, k) => {
      b.setAttribute("aria-selected", k === current ? "true" : "false");
      b.tabIndex = k === current ? 0 : -1;
      if (k === current) b.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
    });
    wheel.querySelector(".pwheel-num").textContent = pad(current + 1);
    wheel.querySelector(".pwheel-count").textContent = `${pad(current + 1)} / ${pad(items.length)}`;
    wheel.querySelector(".pwheel-title").textContent = it.title;
    wheel.querySelector(".pwheel-cat").textContent = it.cat;
    wheel.querySelector(".pwheel-text").textContent = it.text;
    wheel.querySelector(".pwheel-tags").innerHTML = it.tags.map((t) => `<span>${t}</span>`).join("");
    const a = wheel.querySelector(".pwheel-link");
    if (it.link) { a.href = it.link.href; a.hidden = false; } else { a.hidden = true; }
  }

  tabs.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      select(current + (e.key === "ArrowRight" ? 1 : -1));
      tabs.querySelectorAll("button")[current].focus();
    }
  });

  /* Drag or swipe the dial to turn it */
  const vp = wheel.querySelector(".pwheel-viewport");
  let startX = null;
  vp.addEventListener("pointerdown", (e) => { startX = e.clientX; });
  window.addEventListener("pointerup", (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX; startX = null;
    if (Math.abs(dx) > 40) select(current + (dx < 0 ? 1 : -1));
  });

  section.querySelector(".featured-grid").before(wheel);
  section.classList.add("has-wheel");
  select(0);
  document.addEventListener("langchange", () => {
    items = read();
    tabs.querySelectorAll("button").forEach((b, k) => { b.textContent = items[k].title; });
    select(current);
  });
})();
