const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".main-nav");
const backToTop = document.querySelector(".back-to-top");
const progressBar = document.querySelector(".scroll-progress");
const navLinks = [...document.querySelectorAll(".main-nav a")];

function updateScrollUI() {
  const scrollY = window.scrollY;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (scrollY / scrollable) * 100 : 0;

  progressBar.style.width = `${progress}%`;
  header.classList.toggle("is-sticky", scrollY > 110);
  backToTop.classList.toggle("visible", scrollY > 650);
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

menuButton.addEventListener("click", () => {
  const open = !nav.classList.contains("open");
  nav.classList.toggle("open", open);
  menuButton.classList.toggle("active", open);
  menuButton.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("menu-open", open);
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.classList.remove("active");
    menuButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  });
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

const sections = [...document.querySelectorAll("main section[id]")];

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("active", isActive);
      });
    });
  },
  { rootMargin: "-35% 0px -58% 0px" }
);

sections.forEach((section) => sectionObserver.observe(section));

const counterElements = document.querySelectorAll("[data-counter]");
let countersStarted = false;

const counterObserver = new IntersectionObserver(
  (entries) => {
    if (countersStarted || !entries.some((entry) => entry.isIntersecting)) return;
    countersStarted = true;

    counterElements.forEach((counter) => {
      const target = Number(counter.dataset.counter);
      const duration = 1100;
      const start = performance.now();

      function animateCounter(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.round(target * eased);

        if (progress < 1) requestAnimationFrame(animateCounter);
      }

      requestAnimationFrame(animateCounter);
    });

    counterObserver.disconnect();
  },
  { threshold: 0.35 }
);

const trustStrip = document.querySelector(".trust-strip");
if (trustStrip) counterObserver.observe(trustStrip);

const comparison = document.querySelector(".comparison");
const comparisonRange = document.querySelector(".comparison-range");
const comparisonBefore = document.querySelector(".comparison-before");
const comparisonLine = document.querySelector(".comparison-line");

function updateComparison(value) {
  const safeValue = Math.min(100, Math.max(0, Number(value)));
  comparisonBefore.style.width = `${safeValue}%`;
  comparisonLine.style.left = `${safeValue}%`;
}

comparisonRange.addEventListener("input", (event) => {
  updateComparison(event.target.value);
});

updateComparison(comparisonRange.value);

document.querySelectorAll(".faq-item").forEach((item, index) => {
  const button = item.querySelector("button");
  const answer = item.querySelector(".faq-answer");
  const icon = button.querySelector("i");

  if (index === 0) {
    answer.style.maxHeight = `${answer.scrollHeight}px`;
  }

  button.addEventListener("click", () => {
    const isOpen = button.getAttribute("aria-expanded") === "true";

    document.querySelectorAll(".faq-item").forEach((otherItem) => {
      const otherButton = otherItem.querySelector("button");
      const otherAnswer = otherItem.querySelector(".faq-answer");
      const otherIcon = otherButton.querySelector("i");

      otherButton.setAttribute("aria-expanded", "false");
      otherAnswer.style.maxHeight = null;
      otherIcon.textContent = "+";
    });

    if (!isOpen) {
      button.setAttribute("aria-expanded", "true");
      answer.style.maxHeight = `${answer.scrollHeight}px`;
      icon.textContent = "−";
    }
  });
});

const quoteForm = document.querySelector(".quote-form");
const formStatus = document.querySelector(".form-status");

quoteForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = quoteForm.elements.name.value.trim();

  formStatus.textContent =
    `Thanks${name ? `, ${name}` : ""}! This is a demo form. It can be connected to Auckland Rustproofing's email before launch.`;

  quoteForm.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
