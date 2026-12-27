const serviceContent = {
  driveway: {
    heading: "Get your<br>driveway back.",
    description: "Careful pressure washing for concrete that has seen a few seasons. Tell us what needs a reset and where you are.",
    proof: "Concrete, pavers & walkways",
    cta: "Ask about driveway cleaning"
  },
  house: {
    heading: "A fresh start<br>for your siding.",
    description: "A considered wash for siding, trim and the spots that collect grime. Start with the surface and we’ll guide the rest.",
    proof: "Low-pressure house washing",
    cta: "Ask about a house wash"
  },
  gutters: {
    heading: "Clear gutters.<br>Less to worry about.",
    description: "Get leaves and buildup out before the next downpour. A simple request should tell the crew what to look at.",
    proof: "Gutter cleaning & flush",
    cta: "Ask about gutter cleaning"
  }
};

const demoHeading = document.querySelector("[data-demo-heading]");
const demoDescription = document.querySelector("[data-demo-description]");
const demoProof = document.querySelector("[data-demo-proof]");
const demoCta = document.querySelector("[data-demo-cta]");

document.querySelectorAll(".service-option").forEach((button) => {
  button.addEventListener("click", () => {
    const content = serviceContent[button.dataset.service];
    if (!content || button.classList.contains("is-active")) return;

    document.querySelectorAll(".service-option").forEach((option) => {
      const active = option === button;
      option.classList.toggle("is-active", active);
      option.setAttribute("aria-pressed", String(active));
    });

    const demoCopy = document.querySelector(".demo-copy");
    demoCopy.classList.add("is-changing");
    window.setTimeout(() => {
      demoHeading.innerHTML = content.heading;
      demoDescription.textContent = content.description;
      demoProof.textContent = content.proof;
      demoCta.firstChild.textContent = content.cta + " ";
      demoCopy.classList.remove("is-changing");
    }, 150);
  });
});

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  nav.classList.toggle("is-open", isOpen);
});
nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open navigation");
  });
});

const motionReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealItems = document.querySelectorAll(
  ".section-lead,.project,.thinking-heading,.thinking-card,.thinking-close,.difference-copy,.difference-visual,.process-title,.process-list,.contact-kicker,.contact h2,.contact-bottom"
);
if ("IntersectionObserver" in window && !motionReduced) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: .12, rootMargin: "0px 0px -24px 0px" });
  revealItems.forEach((item, index) => {
    item.classList.add("reveal");
    if (item.classList.contains("thinking-card")) item.style.setProperty("--reveal-delay", String(index % 4 * 70) + "ms");
    revealObserver.observe(item);
  });
}
