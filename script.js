// Initialize Lucide Icons

if (typeof lucide !== "undefined") {
  lucide.createIcons();
}

// =============================
// MOBILE NAVIGATION MENU
// =============================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Open or close the mobile menu

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close the menu after clicking a navigation link

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Close the menu when pressing Escape

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    navLinks.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");
  }
});

// =============================
// SCROLL REVEAL ANIMATION
// =============================

const revealElements = document.querySelectorAll(
  ".stat-item, " +
    ".about-content, " +
    ".expertise-card, " +
    ".timeline-item, " +
    ".skill-card, " +
    ".project-card, " +
    ".education-card, " +
    ".contact-card",
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");

          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
    },
  );

  revealElements.forEach((element) => {
    element.classList.add("reveal");

    revealObserver.observe(element);
  });
}

// =============================
// ANIMATED EXPERIENCE COUNTERS
// =============================

const counters = document.querySelectorAll(".counter");

function animateCounter(counter) {
  const target = Number(counter.dataset.target);
  const suffix = counter.dataset.suffix || "";
  const duration = 1200;

  let startTime = null;

  function updateCounter(timestamp) {
    if (startTime === null) {
      startTime = timestamp;
    }

    const progress = Math.min((timestamp - startTime) / duration, 1);

    const current = Math.floor(progress * target);

    counter.textContent = current + suffix;

    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    }
  }

  requestAnimationFrame(updateCounter);
}

if (
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);

          counterObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.5,
    },
  );

  counters.forEach((counter) => {
    counterObserver.observe(counter);
  });
}

// =============================
// ACTIVE NAVIGATION HIGHLIGHT
// =============================

const sections = document.querySelectorAll("section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

function highlightNavigation() {
  let currentSection = "";

  const scrollPosition = window.scrollY + 150;

  sections.forEach((section) => {
    if (scrollPosition >= section.offsetTop) {
      currentSection = section.id;
    }
  });

  navigationLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + currentSection) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", highlightNavigation);

highlightNavigation();

// =============================
// FLOATING BACK TO TOP BUTTON
// =============================

const backToTop = document.getElementById("backToTop");

function updateBackToTop() {
  if (window.scrollY > 400) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
}

window.addEventListener("scroll", updateBackToTop);

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
  });
});

updateBackToTop();
