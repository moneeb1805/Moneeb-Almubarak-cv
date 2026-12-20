/* Project pages: things rise in as they come into view (GSAP + ScrollTrigger) */
(() => {
  if (!window.gsap || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.utils.toArray("[data-reveal]").forEach((el, i) => {
    gsap.from(el, { y: 50, opacity: 0, duration: 1.1, ease: "expo.out", delay: el.closest(".pj-hero") ? i * 0.06 : 0,
      scrollTrigger: { trigger: el, start: "top 90%" } });
  });
  gsap.from(".pj-did li", { x: -20, opacity: 0, stagger: 0.08, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".pj-did", start: "top 85%" } });
})();
