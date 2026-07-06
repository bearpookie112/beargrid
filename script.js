// ==========================================================================
// Data
// ==========================================================================
const SERVICES = [
  {
    number: "01",
    title: "Strategy & Planning",
    description:
      "We sit down with you to understand your goals, audience, and competitive landscape — then build a clear roadmap that turns ambition into action.",
    tags: ["Market Research", "Roadmapping", "Brand Positioning"],
  },
  {
    number: "02",
    title: "Design & Identity",
    description:
      "From logo to brand system, we craft a visual language that feels distinctly yours and holds up across every surface your customers touch.",
    tags: ["Logo Design", "Brand Guidelines", "Print & Digital"],
  },
  {
    number: "03",
    title: "Web & Digital",
    description:
      "Fast, responsive websites and digital experiences built to convert visitors into customers — no bloat, no templates, no compromises.",
    tags: ["Web Design", "Development", "SEO Foundations"],
  },
  {
    number: "04",
    title: "Ongoing Support",
    description:
      "Monthly retainers for businesses that want a dedicated creative partner without the overhead of an in-house team.",
    tags: ["Maintenance", "Content Updates", "Analytics Review"],
  },
];

const PROCESS_STEPS = [
  { label: "Discovery call", detail: "30 min, no commitment" },
  { label: "Proposal & scope", detail: "Flat-rate or retainer" },
  { label: "Design & build", detail: "Iterative, collaborative" },
  { label: "Launch & handoff", detail: "Full documentation" },
];

// ==========================================================================
// Render dynamic sections
// ==========================================================================
function renderServices() {
  const list = document.getElementById("services-list");
  list.innerHTML = SERVICES.map(
    (svc) => `
    <div class="service-item">
      <span class="service-number">${svc.number}</span>
      <div>
        <h3 class="service-title">${svc.title}</h3>
        <p class="service-desc">${svc.description}</p>
        <div class="service-tags">
          ${svc.tags.map((tag) => `<span class="service-tag">${tag}</span>`).join("")}
        </div>
      </div>
    </div>
  `
  ).join("");
}

function renderProcessSteps() {
  const list = document.getElementById("process-steps");
  list.innerHTML = PROCESS_STEPS.map(
    (step, i) => `
    <li class="process-step">
      <span class="process-step-num">${i + 1}</span>
      <div>
        <p class="process-step-label">${step.label}</p>
        <p class="process-step-detail">${step.detail}</p>
      </div>
    </li>
  `
  ).join("");
}

// ==========================================================================
// Navigation
// ==========================================================================
function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  closeMobileMenu();
}

function closeMobileMenu() {
  const drawer = document.getElementById("mobile-drawer");
  drawer.classList.remove("open");
  document.getElementById("icon-menu").style.display = "";
  document.getElementById("icon-close").style.display = "none";
}

function toggleMobileMenu() {
  const drawer = document.getElementById("mobile-drawer");
  const isOpen = drawer.classList.toggle("open");
  document.getElementById("icon-menu").style.display = isOpen ? "none" : "";
  document.getElementById("icon-close").style.display = isOpen ? "" : "none";
}

function initNav() {
  document.querySelectorAll("[data-scroll]").forEach((el) => {
    el.addEventListener("click", () => scrollToId(el.dataset.scroll));
  });
  document.getElementById("hamburger").addEventListener("click", toggleMobileMenu);
}

// ==========================================================================
// Contact form
// ==========================================================================
function initForm() {
  const form = document.getElementById("contact-form");
  const successPanel = document.getElementById("form-success");
  const submitBtn = document.getElementById("submit-btn");
  const submitLabel = document.getElementById("submit-label");
  const submitIcon = document.getElementById("submit-icon");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitLabel.textContent = "Sending…";
    submitIcon.style.display = "none";

    // Simulate a network request. Replace this with a real submission
    // (e.g. fetch() to your backend, Formspree, Netlify Forms, etc).
    setTimeout(() => {
      form.hidden = true;
      successPanel.hidden = false;
    }, 1200);
  });
}

// ==========================================================================
// Init
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  renderServices();
  renderProcessSteps();
  initNav();
  initForm();
  document.getElementById("year").textContent = new Date().getFullYear();

  if (window.lucide) window.lucide.createIcons();
});
