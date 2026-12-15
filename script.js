const PROJECTS = [
{
  
  id: "kerala-looms",
  title: "Kerala Looms",
  tag: "E-Commerce",
   figma: "https://www.figma.com/proto/R4ZbvFTCjOAKpfl6o0bkGN/Kerala-Looms?node-id=97-166&p=f&viewport=354%2C27%2C0.11&t=D56pxLnZzwJcHeet-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1",
  thumb: "images/kerala-looms.png",
  hero: "images/kerala-looms-banner.png",
  
  summary: "An online platform for discovering and purchasing authentic Kerala handloom products.",
  overview:
    "Kerala Looms is a traditional clothing e-commerce mobile application designed to help users discover and purchase authentic Kerala fashion. The app offers a curated collection of sarees, kurtas, lehengas, and ethnic wear through a seamless and premium shopping experience.",

  problem:
    "Many traditional clothing stores lack a modern digital shopping experience. Users often face difficulties finding authentic Kerala fashion online due to poor navigation, limited product information, and complicated purchasing flows.",

  solution:
    "Designed a clean and intuitive shopping experience with easy category browsing, powerful product discovery, wishlist functionality, secure checkout, and elegant product presentation that reflects Kerala's cultural heritage.",

  outcome:
    "The final product delivers a premium and user-friendly shopping experience that makes discovering and purchasing traditional Kerala clothing simple, enjoyable, and trustworthy.",
    research: [
  "Users wanted a simple and visually appealing shopping experience.",
  "Customers preferred clear categories such as Sarees, Kurtas, and Lehengas.",
  "Many users found it difficult to verify product authenticity online.",
  "Users expected detailed product images and descriptions.",
  "Fast checkout and order tracking were highly requested features."
],

  ui: [
    "images/Home-looms.png",
    "images/Wishlist.png",
    "images/Product-detail page.png"
  ],

  wireframes: [
    "images/wireframe.png"
  ],

  notes: [
    
  ]
  
},
{
  
  id: "cafe-tech",
  title: "Cafe Tech - Smart Café Ordering App",
  tag: "Food & Beverage",

  figma: "https://www.figma.com/proto/qViEmoCCTXJFJxhAKAjpxX/Cafe-Tech?node-id=5-30&p=f&viewport=137%2C234%2C0.07&t=6s2NMcjSkBJiT32x-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1%3A2&page-id=0%3A1",

  thumb: "images/cafe-tech-thumb.webp",
  hero: "images/cafe-tech-screen.webp",

  summary: "A modern café ordering app that enables customers to browse menus, place orders, and enjoy a seamless dining experience.",

  overview: "Cafe Tech is a mobile app designed to simplify café ordering with an intuitive user experience and visually engaging interface.",

  problem: "Customers often face delays while ordering and have limited access to menu information before placing an order.",

  solution: "Designed a user-friendly ordering flow with menu browsing, food details, cart management, and streamlined checkout.",

  outcome: "Created an engaging café ordering experience that improves convenience and customer satisfaction.",

  ui: ["images/cafe-tech-screen.webp"],
  wireframes: [],
  notes: []
},
{
  "id": "kadav-resort",
  "title": "Kadav Resort",
  "tag": "Travel & Hospitality",
  "figma": "https://www.figma.com/proto/ca3ksIXx0HU8D1ZAIceR0p/new-site?node-id=32-206&viewport=400%2C55%2C0.06&t=2dt9qfEtAjugMcVg-1&scaling=scale-down-width&content-scaling=fixed&starting-point-node-id=32%3A206&page-id=0%3A1",
  "thumb": "images/kadav-resort-thumb.webp",
  "summary": "A riverside resort website showcasing nature, activities, wellness, accommodation and dining."
},
{
  "id": "quickbite",
  "title": "QuickBite",
  "tag": "Food Delivery \u00b7 Website",
  "thumb": "images/quickbite-thumb.webp",
  "preview": "quickbite.html",
  "summary": "A food delivery website concept featuring popular dishes, nearby restaurants, offers and app discovery."
}
];


const hasGSAP = typeof gsap !== "undefined" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasScroll = hasGSAP && typeof ScrollTrigger !== "undefined";
if (hasScroll) {
  gsap.registerPlugin(ScrollTrigger);
}

document.addEventListener("DOMContentLoaded", () => {
  initPageTransition();
  initCustomCursor();
  initSmoothAnchors();
  initParticles();
  initByPage();
  initMagneticButtons();
  initSharedScrollAnimations();
});

function initByPage() {
  const page = document.body.dataset.page;
  if (page === "home") initHomePage();
  if (page === "case-study") initCaseStudyPage();
  if (page === "project-details") initProjectDetailsPage();
}

function initHomePage() {
  renderProjectCards();
  animateHeroTitle();


  if (!hasGSAP) return;

  gsap.from(".hero-copy .reveal-up", {
    y: 34,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    stagger: 0.14,
    delay: 0.2
  });

  gsap.from(".hero-orb", { y: 28, opacity: 0, duration: 1.2, ease: "power3.out" });
  gsap.to(".hero-orb", { y: -14, duration: 3.8, ease: "sine.inOut", yoyo: true, repeat: -1 });
  if (!hasScroll) return;
  gsap.from(".tool-card", {
    y: 28,
    opacity: 0,
    duration: 0.85,
    ease: "power2.out",
    stagger: 0.08,
    scrollTrigger: {
      trigger: ".tools-grid",
      start: "top 82%"
    }
  });
}

function initCaseStudyPage() {
  const project = PROJECTS.find(p => p.id === "kerala-looms");
  setText("case-title", project.title);
  setText("case-summary", project.summary);
  setText("case-overview", project.overview);
  setText("case-problem", project.problem);
  document.getElementById("case-wireframes").innerHTML =
  project.wireframes
    .map(img => `<img src="${img}" class="case-img">`)
    .join("");
  document.getElementById("case-ui").innerHTML =
  project.ui
    .map(img => `<img src="${img}" class="case-img">`)
    .join("");
  setText("case-outcome", project.outcome);
  for (const [id, data] of [["case-wireframes", project.wireframes], ["case-ui", project.ui], ["case-research", project.research]]) { if (!data?.length) document.getElementById(id)?.closest("article")?.setAttribute("hidden", ""); }
  const researchList = document.getElementById("case-research");

if (researchList && project.research) {
  researchList.innerHTML = project.research
    .map(item => `<li>${item}</li>`)
    .join("");
}

  const hero = document.getElementById("case-hero-image");
  if (hero) {
    if (project.hero) hero.src = project.hero; else hero.parentElement.hidden = true;
    hero.alt = `${project.title} hero preview`;
  }

  const research = document.getElementById("case-research");
  if (research) {
    research.innerHTML = (project.research || []).map((item) => `<li>${item}</li>`).join("");
  }

const detailLink = document.getElementById("to-project-detail");

if (detailLink) {
  detailLink.href = project.figma || "index.html#projects";
  detailLink.target = project.figma ? "_blank" : "_self";
  detailLink.rel = "noopener noreferrer";
  const nav = document.getElementById("case-details-nav");
  if (nav) nav.href = `project-details.html?project=${encodeURIComponent(project.id)}`;
}
}

function initProjectDetailsPage() {
  const project = getProject();
  setText("detail-title", project.title);
  setText("detail-summary", project.summary);

  const cover = document.getElementById("detail-cover");
  if (cover) {
    if (project.hero) cover.src = project.hero; else cover.parentElement.hidden = true;
    cover.alt = `${project.title} detail cover`;
  }

  const metricsGrid = document.getElementById("metrics-grid");
  if (metricsGrid) {
    metricsGrid.innerHTML = (project.metrics || [])
      .map(
        (metric) => `
          <article class="metric-card glass reveal-up">
            <p class="metric-value">${metric.value}</p>
            <p class="metric-label">${metric.label}</p>
          </article>
        `
      )
      .join("");
  }

  const timeline = document.getElementById("timeline");
  if (timeline) {
    timeline.innerHTML = (project.timeline || [])
      .map(
        (item) => `
          <div class="timeline-item">
            <h3>${item.phase}</h3>
            <p>${item.detail}</p>
          </div>
        `
      )
      .join("");
  }

  const decisions = document.getElementById("design-decisions");
  if (decisions) {
    decisions.innerHTML = (project.decisions || [])
      .map(
        (item) => `
          <article class="decision-card">
            <h3>${item.title}</h3>
            <p>${item.text}</p>
          </article>
        `
      )
      .join("");
  }

  for (const [id, data] of [["metrics-grid", project.metrics], ["timeline", project.timeline], ["design-decisions", project.decisions], ["detail-gallery", project.ui]]) { if (!data?.length) document.getElementById(id)?.closest("section")?.setAttribute("hidden", ""); }
  const gallery = document.getElementById("detail-gallery");
  if (gallery) {
    gallery.innerHTML = (project.ui || [])
      .map(
        (img, idx) => `
          <img src="${img}" alt="${project.title} screen ${idx + 1}" loading="lazy" decoding="async">
        `
      )
      .join("");
  }
}

function renderProjectCards() {
  const container = document.getElementById("projects-grid");
  if (!container) return;

  container.innerHTML = PROJECTS.map(
    (project) => `
      <article class="project-card glass magnetic" data-cursor="view">
        <div class="project-thumb">
          ${project.thumb ? `<img src="${project.thumb}" alt="${project.title} preview" loading="lazy" decoding="async">` : `<div class="missing-preview">${project.title}<small>Preview coming soon</small></div>`}
        </div>
        <div class="project-meta">
          <p class="project-tag">${project.tag}</p>
          <h3 class="project-title">${project.title}</h3>
          <p class="project-text">${project.summary}</p>
        </div>
        <div class="project-actions">
          <a class="btn btn-glow page-link" href="${project.preview || project.figma}" target="${project.preview ? '_self' : '_blank'}" rel="noopener noreferrer">View Project</a>
          ${project.id === 'kerala-looms' ? '<a class="btn btn-ghost page-link" href="case-study.html?project=kerala-looms">Case Study</a>' : ''}
        </div>
      </article>
    `
  ).join("");

  if (!hasScroll) return;

  gsap.from(".project-card", {
  scale: 0.8,
  y: 50,
  opacity: 0,
  duration: 1,
  stagger: 0.15,
  ease: "back.out(1.7)",
  scrollTrigger: {
    trigger: ".projects-grid",
    start: "top 80%"
  }
});
  }
;
    
  ;


function animateHeroTitle() {
  const heading = document.querySelector(".hero-title");
  if (!heading || !hasGSAP) return;

  const text = heading.textContent.trim();
  heading.innerHTML = "";
  text.split("").forEach((char) => {
    const span = document.createElement("span");
    span.textContent = char === " " ? "\u00A0" : char;
    heading.appendChild(span);
  });

  gsap.to(".hero-title span", {
    y: 0,
    opacity: 1,
    duration: 0.85,
    ease: "power3.out",
    stagger: 0.03,
    delay: 0.12
  });
}

function initHeroParallax() {
  const target = document.querySelector(".parallax-target");
  const scope = document.querySelector(".hero");
  if (!target || !scope || !hasGSAP || window.matchMedia("(pointer: coarse)").matches) return;

  const xTo = gsap.quickTo(target, "x", { duration: 0.8, ease: "power3.out" });
  const yTo = gsap.quickTo(target, "y", { duration: 0.8, ease: "power3.out" });
  const rxTo = gsap.quickTo(target, "rotationY", { duration: 0.8, ease: "power3.out" });
  const ryTo = gsap.quickTo(target, "rotationX", { duration: 0.8, ease: "power3.out" });

  scope.addEventListener("mousemove", (event) => {
    const rect = scope.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    xTo(relX * 16);
    yTo(relY * 14);
    rxTo(relX * 8);
    ryTo(relY * -8);
  });

  scope.addEventListener("mouseleave", () => {
    gsap.to(target, { x: 0, y: 0, rotationX: 0, rotationY: 0, duration: 0.9, ease: "power3.out" });
  });

  target.addEventListener("mouseenter", () => {
    gsap.to(target, { boxShadow: "0 22px 52px rgba(6, 25, 73, 0.62), 0 0 30px rgba(104, 187, 255, 0.38)", duration: 0.35 });
  });
  target.addEventListener("mouseleave", () => {
    gsap.to(target, { boxShadow: "0 18px 50px rgba(2, 10, 30, 0.35)", duration: 0.35 });
  });
}

function initSharedScrollAnimations() {
  if (!hasScroll) return;

  gsap.utils.toArray(".reveal-up").forEach((el) => {
    gsap.from(el, {
      y: 24,
      opacity: 0,
      duration: 0.75,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%"
      }
    });
  });

  gsap.utils.toArray(".reveal-left").forEach((el) => {
    gsap.from(el, {
      x: -40,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: el,
        start: "top 83%"
      }
    });
  });

  const aboutImage = document.querySelector(".about-image-mask img");
  if (aboutImage) {
    gsap.to(aboutImage, {
      scale: 1,
      duration: 1.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: aboutImage,
        start: "top 86%"
      }
    });
  }
}

function initPageTransition() {
  const layer = document.querySelector(".page-transition");
  if (!layer || !hasGSAP) return;

  layer.style.display = "block";
  gsap.set(layer, { scaleY: 1, transformOrigin: "top" });
  gsap.to(layer, { scaleY: 0, duration: 1.05, ease: "power4.inOut", delay: 0.08, onComplete: () => { layer.style.display = "none"; } });

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a.page-link");
    if (!link || link.target === "_blank" || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;

    const targetUrl = new URL(link.href, window.location.href);
    if (targetUrl.origin !== window.location.origin) return;

    event.preventDefault();
    layer.style.display = "block";
    gsap.set(layer, { transformOrigin: "bottom" });
    gsap.to(layer, {
      scaleY: 1,
      duration: 0.72,
      ease: "power3.inOut",
      onComplete: () => {
        window.location.href = link.href;
      }
    });
  });
}

function initSmoothAnchors() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const id = anchor.getAttribute("href");
      if (!id || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function initCustomCursor() {
  const ring = document.querySelector(".cursor-ring");
  const dot = document.querySelector(".cursor-dot");
  if (!ring || !dot || window.matchMedia("(pointer: coarse)").matches) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  let dotX = mouseX;
  let dotY = mouseY;

  window.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
  });

  document.addEventListener("mouseover", (event) => {
    const el = event.target.closest("a, .btn, .project-card, .tool-card, .magnetic");
    if (!el) return;
    ring.classList.add("active");
    if (el.dataset.cursor === "view" || el.classList.contains("project-card")) {
      ring.classList.add("view");
    }
  });

  document.addEventListener("mouseout", (event) => {
    const el = event.target.closest("a, .btn, .project-card, .tool-card, .magnetic");
    if (!el) return;
    const entering = event.relatedTarget;
    if (entering && el.contains(entering)) return;
    ring.classList.remove("active", "view");
  });

  const step = () => {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    dotX += (mouseX - dotX) * 0.35;
    dotY += (mouseY - dotY) * 0.35;

    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
    dot.style.transform = `translate(${dotX}px, ${dotY}px) translate(-50%, -50%)`;
    requestAnimationFrame(step);
  };

  step();
}

function initMagneticButtons() {
  if (window.matchMedia("(pointer: coarse)").matches || !hasGSAP) return;
  document.querySelectorAll(".magnetic").forEach((element) => {
    element.addEventListener("mousemove", (event) => {
      const rect = element.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      gsap.to(element, {
        x: x * 0.2,
        y: y * 0.2,
        duration: 0.4,
        ease: "power3.out"
      });
    });
    element.addEventListener("mouseleave", () => {
      gsap.to(element, { x: 0, y: 0, duration: 0.5, ease: "power3.out" });
    });
  });
}


  
  

function getProject() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("project");
  return PROJECTS.find((project) => project.id === id) || PROJECTS.find(p => p.id === "kerala-looms");
}

function setText(id, text) {
  const element = document.getElementById(id);
  if (element) element.textContent = text;
}
const trailDots = [];

for (let i = 0; i < 15; i++) {
  const dot = document.createElement("div");
  dot.classList.add("trail-dot");
  document.body.appendChild(dot);

  trailDots.push({
    el: dot,
    x: 0,
    y: 0
  });
}

let mouseX = 0;
let mouseY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateTrail() {
  let x = mouseX;
  let y = mouseY;

  trailDots.forEach((dot, index) => {
    dot.x += (x - dot.x) * 0.25;
    dot.y += (y - dot.y) * 0.25;

    dot.el.style.left = dot.x + "px";
    dot.el.style.top = dot.y + "px";

    x = dot.x;
    y = dot.y;
  });

  requestAnimationFrame(animateTrail);
  
}

animateTrail();
const orb = document.querySelector(".glass-orb");

if (orb) {

  orb.addEventListener("mousemove", (e) => {

    const rect = orb.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerX) * 20;
    const rotateX = -((y - centerY) / centerY) * 20;

    orb.style.transform = `
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.03)
    `;
  });

  orb.addEventListener("mouseleave", () => {

    orb.style.transform = `
      rotateX(0deg)
      rotateY(0deg)
      scale(1)
    `;
  });

}
function initParticles() {

  const canvas = document.getElementById("particle-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const count = 50;

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 3 + 1,
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: (Math.random() - 0.5) * 0.5
    });
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {

      p.x += p.speedX;
      p.y += p.speedY;

      if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
      if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(120,180,255,0.6)";
      ctx.fill();
    });

    requestAnimationFrame(animate);
  }

  animate();

  window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}