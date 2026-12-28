/* ============================================================
   ARAVINTH KUMAR – WARM THEME JAVASCRIPT
   Features:
   - Preloader fade-out
   - Dynamic typewriter for testing specializations
   - Sticky navbar & active scroll tracker
   - Mobile navigation drawer
   - Scroll-triggered reveal animations
   - Smooth metric count-up animations
   - Toast notification system
   - Dynamic current year
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  // 1. PRELOADER
  const preloader = document.getElementById("preloader");
  if (preloader) {
    window.addEventListener("load", () => {
      setTimeout(() => preloader.classList.add("fade-out"), 300);
    });
    setTimeout(() => preloader.classList.add("fade-out"), 1200);
  }

  // 2. STICKY NAVBAR & ACTIVE SECTION TRACKER
  const header = document.getElementById("header");
  const navLinks = document.querySelectorAll(".nav-link");
  const drawerLinks = document.querySelectorAll(".drawer-link");
  const sections = document.querySelectorAll("section[id]");
  const scrollTopBtn = document.getElementById("scrollTopBtn");

  function handleScroll() {
    const scrollY = window.scrollY;

    // Header styling on scroll
    if (header) {
      if (scrollY > 30) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }

    // Scroll to Top Button
    if (scrollTopBtn) {
      if (scrollY > 400) {
        scrollTopBtn.classList.add("active");
      } else {
        scrollTopBtn.classList.remove("active");
      }
    }

    // Active Section Tracking
    let activeId = "";
    const scrollPosition = scrollY + 200;

    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        activeId = sec.getAttribute("id");
      }
    });

    if (activeId) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${activeId}`) {
          link.classList.add("active");
        }
      });
      drawerLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${activeId}`) {
          link.classList.add("active");
        }
      });
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // 3. MOBILE DRAWER NAVIGATION
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const drawerCloseBtn = document.getElementById("drawerCloseBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const drawerOverlay = document.getElementById("drawerOverlay");

  function openDrawer() {
    if (mobileDrawer && drawerOverlay && hamburgerBtn) {
      mobileDrawer.classList.add("active");
      drawerOverlay.classList.add("active");
      hamburgerBtn.classList.add("active");
      document.body.style.overflow = "hidden";
    }
  }

  function closeDrawer() {
    if (mobileDrawer && drawerOverlay && hamburgerBtn) {
      mobileDrawer.classList.remove("active");
      drawerOverlay.classList.remove("active");
      hamburgerBtn.classList.remove("active");
      document.body.style.overflow = "";
    }
  }

  if (hamburgerBtn) hamburgerBtn.addEventListener("click", openDrawer);
  if (drawerCloseBtn) drawerCloseBtn.addEventListener("click", closeDrawer);
  if (drawerOverlay) drawerOverlay.addEventListener("click", closeDrawer);

  drawerLinks.forEach((link) => link.addEventListener("click", closeDrawer));

  document.addEventListener("keydown", (e) => {
    if (
      e.key === "Escape" &&
      mobileDrawer &&
      mobileDrawer.classList.contains("active")
    ) {
      closeDrawer();
    }
  });

  // 4. TYPEWRITER EFFECT
  const typewriterEl = document.getElementById("typewriter");
  if (typewriterEl) {
    const phrases = [
      "Playwright Automation",
      "JavaScript POM Frameworks",
      "Postman API Testing",
      "Functional & Regression QA",
      "JMeter Performance Benchmarking",
    ];

    let pIdx = 0;
    let cIdx = 0;
    let isDeleting = false;
    let speed = 90;

    function runTypewriter() {
      const current = phrases[pIdx];

      if (isDeleting) {
        typewriterEl.textContent = current.substring(0, cIdx - 1);
        cIdx--;
        speed = 40;
      } else {
        typewriterEl.textContent = current.substring(0, cIdx + 1);
        cIdx++;
        speed = 85;
      }

      if (!isDeleting && cIdx === current.length) {
        isDeleting = true;
        speed = 2000;
      } else if (isDeleting && cIdx === 0) {
        isDeleting = false;
        pIdx = (pIdx + 1) % phrases.length;
        speed = 350;
      }

      setTimeout(runTypewriter, speed);
    }

    setTimeout(runTypewriter, 400);
  }

  // 5. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
  const revealElements = document.querySelectorAll("[data-reveal]");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.getAttribute("data-delay") || 0;
            setTimeout(() => {
              entry.target.classList.add("revealed");
            }, delay);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px",
      },
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("revealed"));
  }

  // 6. METRIC COUNTERS
  const counters = document.querySelectorAll("[data-counter]");

  if (counters.length > 0 && "IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = parseInt(
              entry.target.getAttribute("data-counter"),
              10,
            );
            const duration = 1600;
            const stepTime = 25;
            const steps = duration / stepTime;
            const increment = target / steps;
            let current = 0;

            const timer = setInterval(() => {
              current += increment;
              if (current >= target) {
                entry.target.textContent = target;
                clearInterval(timer);
              } else {
                entry.target.textContent = Math.floor(current);
              }
            }, stepTime);

            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 },
    );

    counters.forEach((c) => counterObserver.observe(c));
  }

  // 7. CURSOR GLOW (Pointer Fine Only)
  const cursorGlow = document.getElementById("cursorGlow");
  if (cursorGlow && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener(
      "mousemove",
      (e) => {
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
      },
      { passive: true },
    );
  } else if (cursorGlow) {
    cursorGlow.style.display = "none";
  }

  // 8. TOAST NOTIFICATION SYSTEM
  const toast = document.getElementById("toastNotification");
  const toastMsg = document.getElementById("toastMessage");

  function showToast(message) {
    if (toast && toastMsg) {
      toastMsg.textContent = message;
      toast.classList.add("active");
      setTimeout(() => toast.classList.remove("active"), 4000);
    }
  }

  // Make showToast globally available for potential future use
  window.showToast = showToast;

  // 9. DYNAMIC CURRENT YEAR
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
