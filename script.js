
/* =========================================
   MINDSCOPE UNIVERSE ENGINE
   Shared visual interaction system
========================================= */

(() => {
  "use strict";

  const body = document.body;
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* 1. PAGE INITIALIZATION */

  body.classList.add("universe-ready");

  const currentPage =
    location.pathname.split("/").pop() || "index.html";

  /* 2. ACTIVE NAVIGATION */

  document.querySelectorAll("nav a").forEach(link => {
    const href = link.getAttribute("href");

    if (href === currentPage) {
      link.classList.add("active-page");
      link.setAttribute("aria-current", "page");
    }
  });

  /* 3. SCROLL REVEAL */

  const revealElements = document.querySelectorAll(
    ".lab-card, .archive-card, .artifact, .secret-card, .stat, .world-card, .feature-panel"
  );

  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("universe-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => {
      element.classList.add("universe-reveal");
      observer.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("universe-visible");
    });
  }

  /* 4. PORTAL INTERACTION */

  const portals = document.querySelectorAll(
    ".portal, .portal-core, .portal-ring"
  );

  portals.forEach(portal => {
    portal.addEventListener("click", () => {
      portal.classList.toggle("portal-awakened");
    });
  });

  /* 5. WORLD CARD TILT */

  if (!reduceMotion) {
    document.querySelectorAll(".world-card").forEach(card => {
      card.addEventListener("pointermove", event => {
        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const rotateX =
          ((y / rect.height) - 0.5) * -5;

        const rotateY =
          ((x / rect.width) - 0.5) * 5;

        card.style.transform =
          `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      });

      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* 6. SMOOTH INTERNAL NAVIGATION */

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start"
      });
    });
  });

  /* 7. COSMIC POINTER LIGHT */

  if (!reduceMotion && window.matchMedia("(pointer:fine)").matches) {
    const glow = document.createElement("div");

    glow.className = "universe-pointer";
    glow.setAttribute("aria-hidden", "true");

    body.appendChild(glow);

    window.addEventListener("pointermove", event => {
      glow.style.left = event.clientX + "px";
      glow.style.top = event.clientY + "px";
      glow.style.opacity = "1";
    });

    window.addEventListener("pointerleave", () => {
      glow.style.opacity = "0";
    });
  }

  /* 8. PORTAL ENTER EFFECT */

  const enterLinks = document.querySelectorAll(
    ".portal-enter, [data-portal-enter]"
  );

  enterLinks.forEach(link => {
    link.addEventListener("click", () => {
      body.classList.add("portal-entering");
    });
  });

  /* 9. DYNAMIC YEAR */

  document.querySelectorAll("[data-current-year]").forEach(element => {
    element.textContent = new Date().getFullYear();
  });

  /* 10. UNIVERSE STATUS */

  window.MindScope = {
    version: "1.0",
    initialized: true,

    getCurrentDimension() {
      return currentPage.replace(".html", "");
    },

    getReducedMotionPreference() {
      return reduceMotion;
    }
  };

  console.info("MindScope Universe Engine initialized.");
})();
