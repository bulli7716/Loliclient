document.documentElement.classList.add("js");

const header = document.querySelector("[data-header]");
const toast = document.querySelector("[data-toast]");
const packageLinks = document.querySelectorAll(".package-link");
const tiltTarget = document.querySelector("[data-tilt]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const updateHeader = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 24);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -5%" },
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

packageLinks.forEach((link) => {
  link.addEventListener("click", () => {
    toast?.classList.add("is-visible");
    window.setTimeout(() => toast?.classList.remove("is-visible"), 3400);
  });
});

if (tiltTarget && !reducedMotion.matches && window.matchMedia("(pointer: fine)").matches) {
  let frame = 0;

  tiltTarget.addEventListener("pointermove", (event) => {
    window.cancelAnimationFrame(frame);
    frame = window.requestAnimationFrame(() => {
      const bounds = tiltTarget.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      tiltTarget.style.setProperty("--ry", `${x * 4.5}deg`);
      tiltTarget.style.setProperty("--rx", `${y * -4}deg`);
    });
  });

  tiltTarget.addEventListener("pointerleave", () => {
    tiltTarget.style.setProperty("--ry", "0deg");
    tiltTarget.style.setProperty("--rx", "0deg");
  });
}

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

