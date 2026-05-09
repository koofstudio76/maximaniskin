gsap.registerPlugin(ScrollTrigger, CustomEase);
CustomEase.create("operaEase", "0.22, 1, 0.36, 1");
CustomEase.create("blurEase", "0.65, 0, 0.35, 1");

const lenis = new Lenis({
  duration: 1.25,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true
});

lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

const progress = document.querySelector(".scroll-progress");
function updateProgress() {
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = scrollHeight > 0 ? window.scrollY / scrollHeight : 0;
  progress.style.width = `${percent * 100}%`;
}
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    lenis.scrollTo(target, { offset: -20 });
  });
});

const glow = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", (event) => {
  gsap.to(glow, { x: event.clientX, y: event.clientY, opacity: 1, duration: 0.5, ease: "operaEase" });
}, { passive: true });

gsap.set(".hero-title span", { yPercent: 115, rotate: 2 });
gsap.set(".hero-image", { scale: 0.82, y: 70 });

gsap.timeline({ defaults: { ease: "operaEase" } })
  .to(".hero-title span", { yPercent: 0, rotate: 0, duration: 1.45, stagger: 0.12 })
  .to(".hero-image", { opacity: 1, scale: 1, y: 0, filter: "blur(0px)", duration: 1.35 }, "-=1.05")
  .to(".hero .reveal", { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.1, stagger: 0.09 }, "-=0.8");

gsap.utils.toArray(".reveal:not(.hero .reveal)").forEach((el) => {
  gsap.to(el, {
    scrollTrigger: { trigger: el, start: "top 86%", end: "bottom 18%", toggleActions: "play none none reverse" },
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    duration: 1.15,
    ease: "blurEase"
  });
});

ScrollTrigger.matchMedia({
  "(min-width: 1101px)": function () {
    gsap.utils.toArray(".horizontal-section").forEach((section) => {
      const track = section.querySelector(".horizontal-track");
      if (!track) return;
      const panels = gsap.utils.toArray(section.querySelectorAll(".panel"));
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const reverse = section.classList.contains("horizontal-reverse");

      if (reverse) gsap.set(track, { x: () => -distance() });

      const horizontalTween = gsap.to(track, {
        x: () => reverse ? 0 : -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${distance()}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });

      panels.forEach((panel) => {
        const image = panel.querySelector("img");
        if (!image) return;
        gsap.fromTo(image, { scale: 1.18, xPercent: reverse ? 8 : -8 }, {
          scale: 1,
          xPercent: reverse ? -8 : 8,
          ease: "none",
          scrollTrigger: {
            trigger: panel,
            containerAnimation: horizontalTween,
            start: "left right",
            end: "right left",
            scrub: true
          }
        });
      });
    });
  }
});

gsap.utils.toArray(".parallax-asset").forEach((el) => {
  const speed = parseFloat(el.dataset.speed || "0.12");
  gsap.to(el, {
    y: () => -window.innerHeight * speed,
    ease: "none",
    scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true }
  });
});

gsap.utils.toArray(".photo-grid img, .project-feature img, .portrait-pair img").forEach((img) => {
  gsap.fromTo(img, { clipPath: "inset(100% 0 0 0)", scale: 1.08 }, {
    clipPath: "inset(0% 0 0 0)",
    scale: 1,
    duration: 1.25,
    ease: "operaEase",
    scrollTrigger: { trigger: img, start: "top 85%", toggleActions: "play none none reverse" }
  });
});

gsap.utils.toArray(".rep-card").forEach((card, index) => {
  gsap.to(card, {
    scrollTrigger: { trigger: card, start: "top 92%", toggleActions: "play none none reverse" },
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    duration: 0.8,
    delay: (index % 4) * 0.04,
    ease: "operaEase"
  });
});

window.addEventListener("resize", () => ScrollTrigger.refresh());
