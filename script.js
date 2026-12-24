
// MINDSCOPE - INTERACTIVE UNIVERSE

const surpriseButton = document.getElementById("surpriseButton");
const surpriseResult = document.getElementById("surpriseResult");

const destinations = [
  { name: "The Playground", url: "playground.html", message: "Your next stop: The Playground 🎮" },
  { name: "Mystery Universe", url: "mystery.html", message: "A mystery is waiting for you 🔮" },
  { name: "Creative Zone", url: "creative.html", message: "Time to create something unexpected 🎨" },
  { name: "Discovery Lab", url: "discovery.html", message: "Something fascinating awaits 🌌" },
  { name: "Collections", url: "collections.html", message: "Explore your collection 🏆" },
  { name: "The Hidden World", url: "hidden.html", message: "A secret world is calling 🗝️" }
];

if (surpriseButton && surpriseResult) {
  surpriseButton.addEventListener("click", () => {
    const destination = destinations[Math.floor(Math.random() * destinations.length)];

    surpriseResult.textContent = destination.message;

    surpriseButton.textContent = "Take me there ↗";

    surpriseButton.onclick = () => {
      window.location.href = destination.url;
    };
  });
}

// Smooth navigation
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", event => {
    const target = document.querySelector(link.getAttribute("href"));

    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Reveal sections when scrolling
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".section, .world-card, .experience-card").forEach(element => {
  element.classList.add("reveal");
  revealObserver.observe(element);
});

console.log("MindScope universe initialized ✨");
