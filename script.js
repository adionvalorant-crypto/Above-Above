const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canvas = document.querySelector("#orb");
const stage = document.querySelector(".orb-stage");

async function mountOrb() {
  if (!canvas) return;
  try {
    const THREE = await import("https://cdn.jsdelivr.net/npm/three@0.188.0/build/three.module.js");
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, canvas.clientWidth / canvas.clientHeight, .1, 40);
    camera.position.set(0, 0, 7.4);

    scene.add(new THREE.HemisphereLight(0xf5ffcb, 0x34412c, 2.15));
    const key = new THREE.DirectionalLight(0xf5ffd2, 4.4);
    key.position.set(-3, 4, 5);
    scene.add(key);
    const rim = new THREE.PointLight(0xff8558, 3.2, 12);
    rim.position.set(3, -1.5, 3);
    scene.add(rim);

    const group = new THREE.Group();
    scene.add(group);
    const material = new THREE.MeshPhysicalMaterial({
      color: 0x9dc832, roughness: .19, metalness: .08,
      clearcoat: 1, clearcoatRoughness: .12,
      transmission: .12, thickness: 1.1, ior: 1.27
    });
    const drop = new THREE.Mesh(new THREE.SphereGeometry(1.25, 72, 56), material);
    drop.scale.set(.88, 1.06, .76);
    group.add(drop);

    const ringMat = new THREE.MeshBasicMaterial({ color: 0xeaf5c1, transparent: true, opacity: .72 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.75, .008, 8, 160), ringMat);
    ring.rotation.set(.9, .24, -.38);
    group.add(ring);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.92, .004, 8, 160), new THREE.MeshBasicMaterial({ color: 0x263c27, transparent: true, opacity: .34 }));
    ring2.rotation.set(1.4, -.4, .15);
    group.add(ring2);

    const dots = new THREE.Group();
    const dotGeo = new THREE.SphereGeometry(.035, 12, 10);
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * Math.PI * 2;
      const dot = new THREE.Mesh(dotGeo, new THREE.MeshBasicMaterial({ color: i % 4 ? 0xf2f5dc : 0xf1805c }));
      dot.position.set(Math.cos(a) * 1.77, Math.sin(a) * 1.77, .02);
      dots.add(dot);
    }
    dots.rotation.set(.9, .24, -.38);
    group.add(dots);

    stage.classList.add("webgl-ready");
    let pointerX = 0, pointerY = 0, targetX = 0, targetY = 0;
    const onPointer = (event) => {
      const rect = canvas.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - .5) * .32;
      targetY = ((event.clientY - rect.top) / rect.height - .5) * .24;
    };
    stage.addEventListener("pointermove", onPointer, { passive: true });
    stage.addEventListener("pointerleave", () => { targetX = 0; targetY = 0; }, { passive: true });

    const resize = () => {
      const width = canvas.clientWidth, height = canvas.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    let frame = 0;
    renderer.setAnimationLoop(() => {
      frame += 1;
      if (!prefersReducedMotion) {
        pointerX += (targetX - pointerX) * .035;
        pointerY += (targetY - pointerY) * .035;
        group.rotation.y = frame * .0019 + pointerX;
        group.rotation.x = Math.sin(frame * .0014) * .11 + pointerY;
        drop.scale.y = 1.06 + Math.sin(frame * .012) * .018;
        ring.rotation.z += .00055;
        ring2.rotation.x += .00036;
      }
      renderer.render(scene, camera);
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) renderer.setAnimationLoop(null);
      else renderer.setAnimationLoop(() => {
        if (!prefersReducedMotion) {
          pointerX += (targetX - pointerX) * .035;
          pointerY += (targetY - pointerY) * .035;
          group.rotation.y = frame * .0019 + pointerX;
          group.rotation.x = Math.sin(frame * .0014) * .11 + pointerY;
          drop.scale.y = 1.06 + Math.sin(frame * .012) * .018;
          ring.rotation.z += .00055;
          ring2.rotation.x += .00036;
        }
        frame += 1;
        renderer.render(scene, camera);
      });
    });
  } catch (error) {
    console.info("3D preview unavailable; showing the CSS artwork.", error);
  }
}
mountOrb();

const demoCopy = {
  wash: {
    headline: "That first<br>walk up feeling.",
    copy: "A brighter driveway. A cared-for home. The little things you notice every time you pull in.",
    services: ["Driveways<br>& walkways", "House<br>washing", "Decks &<br>patios", "Gutters &<br>more"]
  },
  clean: {
    headline: "Come home<br>to the good stuff.",
    copy: "A fresh kitchen. A reset living room. The calm that comes from knowing it's handled.",
    services: ["Regular<br>cleaning", "Deep<br>cleaning", "Move-in<br>& move-out", "Small office<br>care"]
  }
};
document.querySelectorAll(".switch").forEach((button) => {
  button.addEventListener("click", () => {
    const content = demoCopy[button.dataset.kind];
    document.querySelectorAll(".switch").forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    document.querySelector("#demo-headline").innerHTML = content.headline;
    document.querySelector("#demo-copy").textContent = content.copy;
    document.querySelectorAll(".site-service-row>div:not(:first-child) span").forEach((item, index) => {
      item.innerHTML = content.services[index];
    });
    const site = document.querySelector(".showcase-site");
    site.classList.remove("switch-pop");
    requestAnimationFrame(() => site.classList.add("switch-pop"));
    window.setTimeout(() => site.classList.remove("switch-pop"), 450);
  });
});

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuButton?.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  nav.classList.toggle("open", open);
});
nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
  menuButton?.setAttribute("aria-label", "Open menu");
}));

const revealTargets = document.querySelectorAll(".intro-content,.work-head,.showcase,.blueprint-main,.process-top,.process-section h2,.process-grid,.contact-copy,.contact-orbit");
if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const reveal = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .12, rootMargin: "0px 0px -35px 0px" });
  revealTargets.forEach((target) => {
    target.classList.add("reveal");
    reveal.observe(target);
  });
}
