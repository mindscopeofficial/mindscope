
/* ==========================================
   MINDSCOPE - INTERACTIVE EXPERIENCE ENGINE
   ========================================== */

/* 1. SURPRISE ME */

const destinations = [
  "playground.html",
  "mystery.html",
  "creative.html",
  "discovery.html",
  "collections.html",
  "hidden.html"
];

const surpriseButton = document.getElementById("surpriseButton");
const surpriseResult = document.getElementById("surpriseResult");

if (surpriseButton) {
  surpriseButton.addEventListener("click", () => {
    const destination =
      destinations[Math.floor(Math.random() * destinations.length)];

    if (surpriseResult) {
      surpriseResult.textContent = "Your next adventure is waiting...";
    }

    setTimeout(() => {
      window.location.href = destination;
    }, 650);
  });
}


/* 2. REVEAL ANIMATIONS */

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  ".world-card, .experience-card, .section-heading, .discover-links, .surprise-section"
).forEach(element => {
  element.classList.add("reveal");
  revealObserver.observe(element);
});


/* 3. BACKGROUND CUSTOMIZER */

const themePresets = [
  {
    name: "Cosmic Dream",
    id: "cosmic",
    colors: ["#713dff", "#ff44b5", "#00c7ff"],
    background: "#080817"
  },
  {
    name: "Aurora",
    id: "aurora",
    colors: ["#00e6b8", "#397dff", "#9d58ff"],
    background: "#061a25"
  },
  {
    name: "Cotton Candy",
    id: "candy",
    colors: ["#ff70cf", "#a47aff", "#65dfff"],
    background: "#1a102b"
  },
  {
    name: "Deep Ocean",
    id: "ocean",
    colors: ["#0066cc", "#00d5d5", "#153d8c"],
    background: "#041a2c"
  },
  {
    name: "Solar Flare",
    id: "sunset",
    colors: ["#ff6b55", "#ffae50", "#e84e9b"],
    background: "#210d20"
  },
  {
    name: "Emerald Galaxy",
    id: "emerald",
    colors: ["#00d99b", "#64e7a7", "#168cbb"],
    background: "#061e1b"
  },
  {
    name: "Purple Haze",
    id: "purple",
    colors: ["#8c52ff", "#d45bff", "#5333b8"],
    background: "#110923"
  },
  {
    name: "Electric Night",
    id: "electric",
    colors: ["#00e5ff", "#4169ff", "#b04bff"],
    background: "#080d26"
  },
  {
    name: "Rose Universe",
    id: "rose",
    colors: ["#ff5d9e", "#ff94b9", "#995cff"],
    background: "#210b20"
  },
  {
    name: "Golden Hour",
    id: "gold",
    colors: ["#ffc857", "#ff8155", "#b65aff"],
    background: "#21130c"
  },
  {
    name: "Midnight",
    id: "midnight",
    colors: ["#4855b9", "#7d69ff", "#252c69"],
    background: "#080a19"
  },
  {
    name: "Arctic",
    id: "arctic",
    colors: ["#7beaff", "#a7c7ff", "#657eff"],
    background: "#071827"
  }
];

const STORAGE_KEY = "mindscope_theme_v1";

function getSavedTheme() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

let currentTheme = getSavedTheme();

function saveTheme() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(currentTheme));
  } catch {
    console.warn("Theme could not be saved in this browser.");
  }
}


/* 4. CREATE CUSTOMIZER INTERFACE */

const customizer = document.createElement("div");

customizer.innerHTML = `
  <button class="theme-toggle" id="themeToggle"
    aria-label="Open background customizer"
    aria-expanded="false">🎨</button>

  <div class="theme-panel" id="themePanel" hidden>
    <div style="display:flex;justify-content:space-between;align-items:center">
      <h3>✨ Your universe</h3>
      <button id="themeClose" aria-label="Close customizer">✕</button>
    </div>

    <p style="color:#b9b3d3;font-size:.85rem;margin-bottom:16px">
      Make MindScope look the way you imagine it.
    </p>

    <h4 style="margin-bottom:12px">🌈 Choose a universe</h4>
    <div class="theme-options" id="themeOptions"></div>

    <div style="margin-top:24px">
      <h4>🎨 Create your own gradient</h4>
      <label style="display:block;margin-top:12px;font-size:.85rem">
        First colour
        <input type="color" id="colorOne" value="#713dff"
          style="display:block;width:100%;height:42px;margin-top:6px">
      </label>

      <label style="display:block;margin-top:12px;font-size:.85rem">
        Second colour
        <input type="color" id="colorTwo" value="#ff44b5"
          style="display:block;width:100%;height:42px;margin-top:6px">
      </label>

      <label style="display:block;margin-top:12px;font-size:.85rem">
        Third colour
        <input type="color" id="colorThree" value="#00c7ff"
          style="display:block;width:100%;height:42px;margin-top:6px">
      </label>

      <button id="applyCustom" style="width:100%;margin-top:15px">
        Apply my colours ✨
      </button>
    </div>

    <div style="margin-top:24px">
      <h4>🌟 Animation intensity</h4>
      <input id="motionControl" type="range" min="0" max="100"
        value="100" style="width:100%;margin-top:12px">
      <p id="motionLabel" style="font-size:.8rem;color:#aaa">
        Full animation
      </p>
    </div>

    <div style="display:flex;gap:10px;margin-top:20px">
      <button id="saveTheme" style="flex:1">Save theme</button>
      <button id="resetTheme" style="flex:1">Reset</button>
    </div>

    <p id="themeMessage"
      style="color:#8eeaff;font-size:.8rem;margin-top:13px"
      aria-live="polite"></p>
  </div>
`;

document.body.appendChild(customizer);


/* 5. APPLY BACKGROUNDS */

function applyBackground(colors, background, intensity = 100) {
  document.documentElement.style.setProperty("--bg", background);

  document.documentElement.style.setProperty(
    "--glow",
    colors[0] + "55"
  );

  document.body.style.setProperty(
    "--custom-aurora",
    `radial-gradient(ellipse at 15% 25%, ${colors[0]}55, transparent 38%),
     radial-gradient(ellipse at 80% 20%, ${colors[1]}44, transparent 38%),
     radial-gradient(ellipse at 55% 75%, ${colors[2]}44, transparent 38%)`
  );

  document.body.style.setProperty(
    "--custom-motion",
    intensity + "%"
  );

  document.body.style.setProperty(
    "--particle-opacity",
    (intensity / 100 * 0.3).toString()
  );

  const aurora = document.createElement("style");
  aurora.id = "customThemeStyle";

  const oldStyle = document.getElementById("customThemeStyle");
  if (oldStyle) oldStyle.remove();

  aurora.textContent = `
    body::before {
      background: var(--custom-aurora) !important;
      animation-duration: ${intensity === 0 ? "0s" : (24 - intensity * 0.16) + "s"} !important;
    }
    body::after {
      opacity: var(--particle-opacity) !important;
      animation-duration: ${intensity === 0 ? "0s" : (90 - intensity * 0.5) + "s"} !important;
    }
  `;

  document.head.appendChild(aurora);

  document.getElementById("motionControl").value = intensity;
  document.getElementById("motionLabel").textContent =
    intensity === 0 ? "Animations off" :
    intensity < 35 ? "Gentle movement" :
    intensity < 70 ? "Balanced movement" : "Full animation";
}


/* 6. RENDER THEME OPTIONS */

const themeOptions = document.getElementById("themeOptions");

themePresets.forEach(theme => {
  const button = document.createElement("button");

  button.className = "theme-option";
  button.title = theme.name;
  button.setAttribute("aria-label", theme.name);

  button.style.background =
    `linear-gradient(135deg, ${theme.colors.join(",")})`;

  button.addEventListener("click", () => {
    currentTheme = {
      colors: theme.colors,
      background: theme.background,
      intensity: Number(currentTheme.intensity ?? 100)
    };

    applyBackground(
      currentTheme.colors,
      currentTheme.background,
      currentTheme.intensity
    );

    document.getElementById("themeMessage").textContent =
      theme.name + " theme applied!";
  });

  themeOptions.appendChild(button);
});


/* 7. CUSTOM COLOUR CONTROLS */

document.getElementById("applyCustom").addEventListener("click", () => {
  const colors = [
    document.getElementById("colorOne").value,
    document.getElementById("colorTwo").value,
    document.getElementById("colorThree").value
  ];

  currentTheme = {
    colors,
    background: "#0c0a20",
    intensity: Number(document.getElementById("motionControl").value)
  };

  applyBackground(
    colors,
    currentTheme.background,
    currentTheme.intensity
  );

  document.getElementById("themeMessage").textContent =
    "Your custom universe is ready! 🌈";
});


/* 8. ANIMATION SLIDER */

document.getElementById("motionControl").addEventListener("input", event => {
  const intensity = Number(event.target.value);

  currentTheme.intensity = intensity;

  applyBackground(
    currentTheme.colors || themePresets[0].colors,
    currentTheme.background || themePresets[0].background,
    intensity
  );
});


/* 9. OPEN AND CLOSE PANEL */

const toggle = document.getElementById("themeToggle");
const panel = document.getElementById("themePanel");

toggle.addEventListener("click", () => {
  panel.hidden = !panel.hidden;
  toggle.setAttribute("aria-expanded", String(!panel.hidden));
});

document.getElementById("themeClose").addEventListener("click", () => {
  panel.hidden = true;
  toggle.setAttribute("aria-expanded", "false");
});


/* 10. SAVE AND RESTORE */

document.getElementById("saveTheme").addEventListener("click", () => {
  saveTheme();

  document.getElementById("themeMessage").textContent =
    "Your theme has been saved in this browser! 💜";
});

document.getElementById("resetTheme").addEventListener("click", () => {
  currentTheme = {
    colors: themePresets[0].colors,
    background: themePresets[0].background,
    intensity: 100
  };

  applyBackground(
    currentTheme.colors,
    currentTheme.background,
    100
  );

  saveTheme();

  document.getElementById("themeMessage").textContent =
    "Back to the original cosmic universe.";
});


/* 11. INITIALIZE SAVED THEME */

if (
  Array.isArray(currentTheme.colors) &&
  currentTheme.colors.length === 3
) {
  applyBackground(
    currentTheme.colors,
    currentTheme.background || "#080817",
    Number(currentTheme.intensity ?? 100)
  );
} else {
  currentTheme = {
    colors: themePresets[0].colors,
    background: themePresets[0].background,
    intensity: 100
  };

  applyBackground(
    currentTheme.colors,
    currentTheme.background,
    currentTheme.intensity
  );
}

console.log("MindScope experience engine loaded ✨");
