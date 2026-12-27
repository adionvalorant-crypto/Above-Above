const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const serviceContent = {
  driveway: {
    heading: "We get the<br>grime off<br>your driveway.",
    description: "Driveways, paths and patio concrete. Tell us what needs a clean and where the job is; we’ll take it from there.",
    proof: "Driveways · paths · patios",
    cta: "Ask about your driveway"
  },
  house: {
    heading: "A fresh start<br>for your siding.",
    description: "A considered wash for siding, trim and the spots that collect grime. Start with the surface and we’ll guide the rest.",
    proof: "Low-pressure house washing",
    cta: "Ask about a house wash"
  },
  gutters: {
    heading: "Clear gutters.<br>Less to worry about.",
    description: "Leaves and buildup out before the next downpour. Tell us the size of the place and where it is.",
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

/* Cursor and touch-led wash reveal: the clean color follows the user's hand. */
const washStage = document.querySelector("[data-wash-stage]");
if (washStage) {
  let washX = 52;
  let washY = 54;
  let dragging = false;
  let lastSpray = 0;\n  let lastWake = 0;

  const moveWash = (x, y, makeSpray = false) => {
    const bounds = washStage.getBoundingClientRect();
    washX = Math.max(4, Math.min(96, ((x - bounds.left) / bounds.width) * 100));
    washY = Math.max(6, Math.min(94, ((y - bounds.top) / bounds.height) * 100));
    washStage.style.setProperty("--spot-x", washX + "%");
    washStage.style.setProperty("--spot-y", washY + "%");
    washStage.classList.add("is-hovered");

    const now = performance.now();
    if (makeSpray && !prefersReducedMotion && now - lastSpray > 68) {
      lastSpray = now;
      spray(x - bounds.left, y - bounds.top);
    }
  };

  const spray = (x, y) => {
    for (let i = 0; i < 3; i++) {
      const drop = document.createElement("i");
      drop.className = "wash-drop";
      drop.style.left = x + "px";
      drop.style.top = y + "px";
      drop.style.setProperty("--drift-x", (Math.random() * 74 - 37) + "px");
      drop.style.setProperty("--drift-y", (-18 - Math.random() * 54) + "px");
      drop.style.setProperty("--drop-size", (3 + Math.random() * 5) + "px");
      washStage.append(drop);
      window.setTimeout(() => drop.remove(), 620);
    }
  };

  washStage.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") moveWash(event.clientX, event.clientY);
  });
  washStage.addEventListener("pointermove", (event) => {
    if (event.pointerType === "mouse" || dragging) {
      moveWash(event.clientX, event.clientY, true);
    }
  });
  washStage.addEventListener("pointerdown", (event) => {
    dragging = true;
    washStage.classList.add("is-pressed");
    try { washStage.setPointerCapture(event.pointerId); } catch {}
    moveWash(event.clientX, event.clientY, true);
  });
  const releaseWash = (event) => {
    dragging = false;
    washStage.classList.remove("is-pressed");
    if (event.pointerType === "touch") {
      window.setTimeout(() => washStage.classList.remove("is-hovered"), 1100);
    }
  };
  washStage.addEventListener("pointerup", releaseWash);
  washStage.addEventListener("pointercancel", releaseWash);
  washStage.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse" && !dragging) washStage.classList.remove("is-hovered");
  });
  washStage.addEventListener("keydown", (event) => {
    const step = event.shiftKey ? 12 : 6;
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home"].includes(event.key)) return;
    event.preventDefault();
    if (event.key === "Home") {
      washX = 52;
      washY = 54;
    } else if (event.key === "ArrowLeft") washX -= step;
    else if (event.key === "ArrowRight") washX += step;
    else if (event.key === "ArrowUp") washY -= step;
    else if (event.key === "ArrowDown") washY += step;
    washX = Math.max(4, Math.min(96, washX));
    washY = Math.max(6, Math.min(94, washY));
    washStage.style.setProperty("--spot-x", washX + "%");
    washStage.style.setProperty("--spot-y", washY + "%");
    washStage.classList.add("is-hovered");
  });
}

const hero = document.querySelector(".hero");
const heroPhoto = document.querySelector(".hero-photo");
if (hero && heroPhoto && !prefersReducedMotion) {
  const updateHeroDepth = (event) => {
    if (event.pointerType === "touch" && event.type === "pointermove" && event.buttons === 0) return;
    const bounds = hero.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    hero.style.setProperty("--glow-x", ((x + .5) * 100) + "%");
    hero.style.setProperty("--glow-y", ((y + .5) * 100) + "%");
    hero.style.setProperty("--copy-x", (-x * 7) + "px");
    hero.style.setProperty("--copy-y", (-y * 5) + "px");
    heroPhoto.style.setProperty("--photo-x", (-x * 13) + "px");
    heroPhoto.style.setProperty("--photo-y", (-y * 10) + "px");
    hero.classList.add("has-pointer");
  };
  hero.addEventListener("pointermove", updateHeroDepth, { passive: true });
  hero.addEventListener("pointerleave", () => {
    hero.style.setProperty("--copy-x", "0px");
    hero.style.setProperty("--copy-y", "0px");
    hero.style.setProperty("--photo-x", "0px");
    hero.style.setProperty("--photo-y", "0px");
    hero.classList.remove("has-pointer");
  });
}

/* The CTA leans towards a mouse; the wash canvas above stays touch-native. */
document.querySelectorAll("[data-magnetic]").forEach((element) => {
  element.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    const rect = element.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) / rect.width;
    const dy = (event.clientY - (rect.top + rect.height / 2)) / rect.height;
    element.style.setProperty("--mag-x", (dx * 9) + "px");
    element.style.setProperty("--mag-y", (dy * 7) + "px");
  }, { passive: true });
  element.addEventListener("pointerleave", () => {
    element.style.setProperty("--mag-x", "0px");
    element.style.setProperty("--mag-y", "0px");
  });
});

/* Slim reading-progress line, no scroll-jacking. */
const header = document.querySelector(".header");
let scrollFrame = false;
const updateProgress = () => {
  if (!header || scrollFrame) return;
  scrollFrame = true;
  requestAnimationFrame(() => {
    const range = document.documentElement.scrollHeight - window.innerHeight;
    const progress = range > 0 ? (window.scrollY / range) * 100 : 0;
    header.style.setProperty("--scroll-progress", progress + "%");
    scrollFrame = false;
  });
};
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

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

const revealItems = document.querySelectorAll(
  ".section-lead,.project,.thinking-heading,.thinking-card,.thinking-close,.difference-copy,.difference-visual,.process-title,.process-list,.contact-kicker,.contact h2,.contact-bottom"
);
if ("IntersectionObserver" in window && !prefersReducedMotion) {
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
