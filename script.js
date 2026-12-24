
// MINDSCOPE 2.0

document.addEventListener("DOMContentLoaded", () => {

  // Smooth scrolling
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const target = document.querySelector(link.getAttribute("href"));

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // Reveal elements while scrolling
  const revealElements = document.querySelectorAll(
    ".world-card, .feature-panel, .world-intro, .ending"
  );

  revealElements.forEach(element => {
    element.classList.add("reveal");
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => observer.observe(element));
  } else {
    revealElements.forEach(element => element.classList.add("visible"));
  }

  // Portal entrance effect
  const portal = document.querySelector(".portal-stage");
  const enterButton = document.querySelector(
    '.hero a[href="#worlds"]'
  );

  if (portal && enterButton) {
    enterButton.addEventListener("click", () => {
      portal.classList.add("portal-entering");

      window.setTimeout(() => {
        portal.classList.remove("portal-entering");
      }, 1400);
    });
  }

  // Subtle pointer movement on world cards
  document.querySelectorAll(".world-card").forEach(card => {
    card.addEventListener("pointermove", event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      card.style.setProperty("--pointer-x", `${x * 100}%`);
      card.style.setProperty("--pointer-y", `${y * 100}%`);
    });
  });

  // Dynamic year for any footer year element
  const year = document.querySelector("[data-year]");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

});
