const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const serviceContent = {
  driveway: {
    heading: "We get the<br>grime off<br>your driveway.",
    description: "Driveways, paths and patio concrete. Tell us what needs a clean and where the job is; we’ll take it from there.",
    proof: "Driveways · paths · patios",
    cta: "Ask about your driveway", visual: "GRIME OUT.|GOOD DAY IN.", preview: "driveway"
  },
  house: {
    heading: "A fresh start<br>for your siding.",
    description: "A considered wash for siding, trim and the spots that collect grime. Start with the surface and we’ll guide the rest.",
    proof: "Low-pressure house washing",
    cta: "Ask about a house wash", visual: "SOFT WASH.|FRESH START.", preview: "house"
  },
  gutters: {
    heading: "Clear gutters.<br>Less to worry about.",
    description: "Leaves and buildup out before the next downpour. Tell us the size of the place and where it is.",
    proof: "Gutter cleaning & flush",
    cta: "Ask about gutter cleaning", visual: "CLEAR FLOW.|RAIN READY.", preview: "gutters"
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
      const projectWindow = document.querySelector(".project-window");
      projectWindow?.setAttribute("data-preview", content.preview);
      const imageIndex = document.querySelector(".image-index");
      if (imageIndex) imageIndex.innerHTML = content.visual.split("|").join("<br>");
      document.querySelector(".image-side-label")?.replaceChildren(document.createTextNode("INTERACTION STUDY / " + content.preview.toUpperCase() + " / NOT BEFORE & AFTER"));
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
  let lastSpray = 0;
  let lastWake = 0;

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

/* A short, honest site check turns the advice into something useful. */
const checkRows = [...document.querySelectorAll("[data-check-row]")];
const checkButton = document.querySelector("[data-check-submit]");
const checkScore = document.querySelector("[data-result-score]");
const checkCopy = document.querySelector("[data-result-copy]");
checkRows.forEach((row) => {
  row.querySelectorAll("[data-answer]").forEach((answer) => answer.addEventListener("click", () => {
    row.dataset.answer = answer.dataset.answer;
    row.querySelectorAll("[data-answer]").forEach((sibling) => sibling.setAttribute("aria-pressed", String(sibling === answer)));
  }));
});
checkButton?.addEventListener("click", () => {
  const answered = checkRows.filter((row) => row.dataset.answer);
  if (!answered.length) {
    checkButton.classList.remove("is-nudge");
    void checkButton.offsetWidth;
    checkButton.classList.add("is-nudge");
    checkCopy.textContent = "Pick YES or NOT YET on at least one line first. No pressure—this is for your own use.";
    return;
  }
  const yes = answered.filter((row) => row.dataset.answer === "yes").length;
  const missing = checkRows.filter((row) => row.dataset.answer === "no").map((row) => row.querySelector(".check-row-label").textContent.toLowerCase());
  checkScore.innerHTML = yes + "<small>/ 4</small>";
  checkScore.style.setProperty("--score-progress", (yes / 4 * 360) + "deg");
  checkScore.classList.remove("bump");
  void checkScore.offsetWidth;
  checkScore.classList.add("bump");
  if (answered.length < 4) {
    checkCopy.textContent = "Answer the remaining " + (4 - answered.length) + " " + ((4 - answered.length) === 1 ? "question" : "questions") + " for a complete read. So far: " + yes + " of " + answered.length + " basics are covered.";
  } else if (yes === 4) {
    checkCopy.textContent = "Solid foundation. Now check it on a phone: can a stranger still find all four answers without hunting?";
  } else {
    checkCopy.textContent = "Start here: make " + missing[0] + " easier to spot. Fix the biggest gap first, then run the check again.";
  }
});
/* Subtle pointer tilt on proof cards; touch gets a quick splash instead of a forced hover. */
if (!prefersReducedMotion) {
  document.querySelectorAll(".thinking-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;
      const r = card.getBoundingClientRect();
      const x = (event.clientX - r.left) / r.width - .5;
      const y = (event.clientY - r.top) / r.height - .5;
      card.style.setProperty("--card-x", ((x + .5) * 100) + "%");
      card.style.setProperty("--card-y", ((y + .5) * 100) + "%");
      card.style.setProperty("--tilt-x", (-x * 3.2) + "deg");
      card.style.setProperty("--tilt-y", (y * 3.2) + "deg");
      card.classList.add("is-tracking");
    });
    card.addEventListener("pointerleave", () => {
      card.classList.remove("is-tracking");
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    });
    card.addEventListener("pointerdown", (event) => {
      if (event.pointerType !== "touch") return;
      const splash = document.createElement("i");
      const r = card.getBoundingClientRect();
      splash.className = "wash-wake";
      splash.style.left = (event.clientX - r.left) + "px";
      splash.style.top = (event.clientY - r.top) + "px";
      splash.style.setProperty("--wake-x", (event.clientX - r.left) + "px");
      splash.style.setProperty("--wake-y", (event.clientY - r.top) + "px");
      splash.style.setProperty("--wake-size", "26px");
      card.append(splash);
      window.setTimeout(() => splash.remove(), 580);
    });
  });
}

/* Shared route motion keeps real URLs and gives every page change a full-screen transition. */
document.querySelectorAll("a[href]").forEach((link)=>{
  link.addEventListener("click",(event)=>{
    const url=new URL(link.href,location.href);
    if(url.origin!==location.origin||!url.pathname.endsWith(".html")||url.pathname===location.pathname||event.defaultPrevented||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.target==="_blank"||prefersReducedMotion)return;
    event.preventDefault();
    const layer=document.querySelector(".route-transition");
    layer?.style.setProperty("--route-x",(event.clientX||innerWidth/2)+"px");
    layer?.style.setProperty("--route-y",(event.clientY||innerHeight/2)+"px");
    document.body.classList.add("is-transitioning");
    setTimeout(()=>{location.href=url.href},760);
  });
});
/* Service tabs update a focused detail panel and support arrow-key travel. */
document.querySelectorAll("[data-service-tab]").forEach((tab)=>{
  tab.addEventListener("click",()=>{
    const group=tab.closest("[data-service-explorer]");
    group.querySelectorAll("[data-service-tab]").forEach((item)=>{const active=item===tab;item.setAttribute("aria-selected",String(active));item.tabIndex=active?0:-1});
    group.querySelectorAll("[data-service-panel]").forEach((panel)=>{const active=panel.id===tab.getAttribute("aria-controls");panel.classList.toggle("is-active",active);panel.hidden=!active});
  });
  tab.addEventListener("keydown",(event)=>{
    if(!["ArrowRight","ArrowLeft"].includes(event.key))return;
    event.preventDefault();const tabs=[...tab.closest("[data-service-explorer]").querySelectorAll("[data-service-tab]")];
    const i=tabs.indexOf(tab);const next=tabs[(i+(event.key==="ArrowRight"?1:tabs.length-1))%tabs.length];next.focus();next.click();
  });
});
/* The contact form builds an email draft from the visitor's own project details. */
document.querySelector("[data-contact-form]")?.addEventListener("submit",(event)=>{
  event.preventDefault();const form=event.currentTarget;if(!form.reportValidity())return;
  const d=new FormData(form);
  const lines=["Hi Above/Above,","","Name: "+d.get("name"),"Business: "+d.get("business"),"Email: "+d.get("email"),"Website: "+(d.get("website")||"No current site"),"Service area: "+d.get("area"),"What I want help with: "+d.get("need"),"",d.get("message")||""];
  const subject=encodeURIComponent("Website enquiry from "+d.get("name"));const body=encodeURIComponent(lines.join("\n"));
  location.href="mailto:adionvalorant@gmail.com?subject="+subject+"&body="+body;
});
const requestedService=new URLSearchParams(location.search).get("need");
const needSelect=document.querySelector('[name="need"]');
if(requestedService&&needSelect&&[...needSelect.options].some((option)=>option.value===requestedService))needSelect.value=requestedService;

requestAnimationFrame(()=>document.body.classList.add("page-ready"));

// Pointer-responsive art and quiet section reveals.
const finePointer=matchMedia("(hover:hover) and (pointer:fine)").matches;
if(finePointer){
  document.querySelectorAll(".page-hero-art,.sample-image-stage").forEach((art)=>{
    art.addEventListener("pointermove",(event)=>{
      const box=art.getBoundingClientRect(), x=(event.clientX-box.left)/box.width-.5, y=(event.clientY-box.top)/box.height-.5;
      art.style.setProperty("--px",(event.clientX-box.left)+"px");
      art.style.setProperty("--py",(event.clientY-box.top)+"px");
      art.style.setProperty("--rx",(-y*5)+"deg");
      art.style.setProperty("--ry",(x*6)+"deg");
    });
    art.addEventListener("pointerleave",()=>{art.style.setProperty("--rx","0deg");art.style.setProperty("--ry","0deg")});
  });
}
if(!prefersReducedMotion&&"IntersectionObserver" in window){
 const revealTargets=document.querySelectorAll(".feature-card,.studio-principle,.studio-step,.work-case,.case-breakdown>div,.sample-service-card,.sample-proof,.sample-quote-card");
 const revealObserver=new IntersectionObserver((entries)=>{
  entries.forEach((entry)=>{if(entry.isIntersecting){entry.target.classList.add("is-revealed");revealObserver.unobserve(entry.target)}});
 },{threshold:.14,rootMargin:"0px 0px -36px 0px"});
 revealTargets.forEach((el,i)=>{el.classList.add("will-reveal");el.style.setProperty("--reveal-delay",Math.min(i%4,3)*75+"ms");revealObserver.observe(el)});
}
