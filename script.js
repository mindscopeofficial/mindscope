// MINDSCOPE: INTERACTIVE WEBSITE

const articles = [
  {
    title: "The Psychology of First Impressions",
    category: "Behaviour",
    icon: "👁️",
    description: "Why do we form opinions about people so quickly?",
    content: `
      <h2>The Psychology of First Impressions</h2>
      <p>Your brain constantly processes information about the world. When you meet someone, it quickly notices their expressions, voice, behaviour and surroundings.</p>
      <h3>Why does it happen?</h3>
      <p>The brain uses shortcuts to make sense of new situations. These shortcuts help us respond quickly, but they can sometimes lead to inaccurate assumptions.</p>
      <h3>Can first impressions be wrong?</h3>
      <p>Absolutely. Someone who seems quiet might simply need time to feel comfortable. A first impression is only an initial interpretation, not a complete understanding of a person.</p>
      <h3>Think about it</h3>
      <p>Have you ever changed your opinion about someone after getting to know them?</p>
    `
  },
  {
    title: "The Mandela Effect",
    category: "Memory",
    icon: "🧩",
    description: "Why can groups of people remember something incorrectly?",
    content: `
      <h2>The Mandela Effect</h2>
      <p>The Mandela Effect describes a situation where many people share the same incorrect memory.</p>
      <h3>How can this happen?</h3>
      <p>Human memory is reconstructive. Instead of replaying a perfect recording, the brain rebuilds memories using stored information, expectations and later experiences.</p>
      <h3>Interesting fact</h3>
      <p>Confidence in a memory does not guarantee that it is accurate.</p>
      <h3>Remember</h3>
      <p>Memory is useful, but it is not a flawless recording device.</p>
    `
  },
  {
    title: "Why Do We Procrastinate?",
    category: "Behaviour",
    icon: "⏳",
    description: "The surprising psychology behind putting things off.",
    content: `
      <h2>Why Do We Procrastinate?</h2>
      <p>Procrastination means delaying a task even when we know that completing it would be useful.</p>
      <h3>What's happening in the brain?</h3>
      <p>Sometimes an uncomfortable task creates stress or uncertainty. A more enjoyable activity can feel easier in the moment.</p>
      <h3>Try this</h3>
      <p>Break a large task into a tiny first step. Starting can make the task feel more manageable.</p>
    `
  },
  {
    title: "The Placebo Effect",
    category: "Brain Science",
    icon: "💊",
    description: "Can expectations influence how we experience something?",
    content: `
      <h2>The Placebo Effect</h2>
      <p>The placebo effect happens when a person's expectations and the treatment context contribute to a change in how they feel.</p>
      <h3>How does it work?</h3>
      <p>Expectations can influence the brain's processing of symptoms, including pain.</p>
      <h3>Important distinction</h3>
      <p>A placebo is not a replacement for necessary medical care. The effect also does not mean that every illness can be cured by positive thinking.</p>
    `
  },
  {
    title: "The Spotlight Effect",
    category: "Cognitive Biases",
    icon: "🔦",
    description: "Why do we sometimes think everyone is noticing us?",
    content: `
      <h2>The Spotlight Effect</h2>
      <p>The spotlight effect is the tendency to overestimate how much other people notice our appearance, mistakes or behaviour.</p>
      <h3>Why does it happen?</h3>
      <p>We experience our own thoughts and actions directly, so they can feel more noticeable than they are to other people.</p>
      <h3>Reality check</h3>
      <p>Most people are busy thinking about their own day. They may notice much less than we imagine.</p>
    `
  },
  {
    title: "Why Do We Dream?",
    category: "Dreams",
    icon: "🌙",
    description: "Explore what science knows about dreams.",
    content: `
      <h2>Why Do We Dream?</h2>
      <p>Dreams are experiences that can happen during sleep. They may include images, emotions, stories and unusual combinations of memories.</p>
      <h3>What does science suggest?</h3>
      <p>Dreaming is associated with several brain processes, including memory and emotion. Researchers continue to investigate why we dream.</p>
      <h3>Did you know?</h3>
      <p>Vivid dreams are especially associated with REM sleep, although dreaming can occur in other sleep stages too.</p>
    `
  },
  {
    title: "The Bystander Effect",
    category: "Behaviour",
    icon: "👥",
    description: "Why might people hesitate to help in a group?",
    content: `
      <h2>The Bystander Effect</h2>
      <p>The bystander effect describes situations where people may be less likely to take action when others are also present.</p>
      <h3>Why can it happen?</h3>
      <p>People may assume someone else will help, or they may look to others to understand what is happening.</p>
      <h3>What can help?</h3>
      <p>In an emergency, a clear request directed at a specific person can make responsibility easier to understand.</p>
    `
  },
  {
    title: "How Habits Form",
    category: "Brain Science",
    icon: "🔁",
    description: "Discover how repeated actions become automatic.",
    content: `
      <h2>How Habits Form</h2>
      <p>A habit is a behaviour that becomes more automatic through repetition in a familiar context.</p>
      <h3>The habit loop</h3>
      <p>A useful way to understand habits is through cues, routines and rewards.</p>
      <h3>Build a helpful habit</h3>
      <p>Choose a small action, connect it to an existing routine and repeat it consistently.</p>
    `
  },
  {
    title: "The Confirmation Bias",
    category: "Cognitive Biases",
    icon: "🎯",
    description: "Why do we notice information that agrees with us?",
    content: `
      <h2>The Confirmation Bias</h2>
      <p>Confirmation bias is the tendency to favour information that supports what we already believe.</p>
      <h3>Everyday example</h3>
      <p>If you believe a certain method always works, you may remember the successes and overlook the failures.</p>
      <h3>Challenge your thinking</h3>
      <p>Ask yourself: What evidence might prove my current belief wrong?</p>
    `
  },
  {
    title: "The Science of Attention",
    category: "Brain Science",
    icon: "🧠",
    description: "How does your brain decide what deserves attention?",
    content: `
      <h2>The Science of Attention</h2>
      <p>Attention helps the brain select information for deeper processing.</p>
      <h3>Can we focus on everything?</h3>
      <p>No. Attention is limited, so distractions can compete with the task we are trying to complete.</p>
      <h3>Try this</h3>
      <p>Reduce unnecessary interruptions when working on something that needs concentration.</p>
    `
  },
  {
    title: "Why Music Changes Our Mood",
    category: "Emotions",
    icon: "🎧",
    description: "Explore the relationship between music and emotion.",
    content: `
      <h2>Why Music Changes Our Mood</h2>
      <p>Music can influence emotions, memories and attention.</p>
      <h3>Why is it powerful?</h3>
      <p>Music engages several brain systems involved in emotion, memory and reward.</p>
      <h3>Something to notice</h3>
      <p>The same song can create different feelings in different people, depending on their experiences and associations.</p>
    `
  },
  {
    title: "The Science of Curiosity",
    category: "Brain Science",
    icon: "🔍",
    description: "Why does the unknown make us want answers?",
    content: `
      <h2>The Science of Curiosity</h2>
      <p>Curiosity motivates us to seek information and explore unfamiliar ideas.</p>
      <h3>Why do we feel curious?</h3>
      <p>Questions and information gaps can encourage the brain to search for answers.</p>
      <h3>Explore further</h3>
      <p>Try asking one extra question whenever you learn something new.</p>
    `
  }
];

// LIBRARY

const articleGrid = document.getElementById("articleGrid");
const articleCount = document.getElementById("articleCount");
const search = document.getElementById("search");
const reader = document.getElementById("reader");
const articleContent = document.getElementById("articleContent");

let currentCategory = "All";

function displayArticles() {
  const searchTerm = search.value.toLowerCase();

  const filtered = articles.filter(article => {
    const matchesCategory =
      currentCategory === "All" ||
      article.category === currentCategory;

    const matchesSearch =
      article.title.toLowerCase().includes(searchTerm) ||
      article.description.toLowerCase().includes(searchTerm) ||
      article.category.toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  articleCount.textContent = `${filtered.length} discoveries to explore`;

  articleGrid.innerHTML = "";

  if (filtered.length === 0) {
    articleGrid.innerHTML =
      "<p>No discoveries found. Try another search.</p>";
    return;
  }

  filtered.forEach(article => {
    const card = document.createElement("article");
    card.className = "article-card";

    card.innerHTML = `
      <div>
        <div class="article-icon">${article.icon}</div>
        <small>${article.category}</small>
        <h3>${article.title}</h3>
        <p>${article.description}</p>
      </div>
      <p>Explore discovery →</p>
    `;

    card.addEventListener("click", () => {
      articleContent.innerHTML = article.content;
      reader.hidden = false;
      articleGrid.hidden = true;
      document.getElementById("filters").hidden = true;
      document.getElementById("search").hidden = true;
      articleCount.hidden = true;
      reader.scrollIntoView({ behavior: "smooth" });
    });

    articleGrid.appendChild(card);
  });
}

search.addEventListener("input", displayArticles);

document.querySelectorAll("[data-category]").forEach(button => {
  button.addEventListener("click", () => {
    currentCategory = button.dataset.category;

    document.querySelectorAll("[data-category]").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    displayArticles();
  });
});

function closeReader() {
  reader.hidden = true;
  articleGrid.hidden = false;
  document.getElementById("filters").hidden = false;
  document.getElementById("search").hidden = false;
  articleCount.hidden = false;
  reader.scrollIntoView({ behavior: "smooth" });
}

document.getElementById("backToLibrary").addEventListener("click", closeReader);
document.getElementById("backToTopics").addEventListener("click", closeReader);

// FEATURED DISCOVERY

document.getElementById("featuredButton").addEventListener("click", () => {
  const featured = articles[4];
  articleContent.innerHTML = featured.content;
  reader.hidden = false;
  articleGrid.hidden = true;
  document.getElementById("filters").hidden = true;
  document.getElementById("search").hidden = true;
  articleCount.hidden = true;
  reader.scrollIntoView({ behavior: "smooth" });
});

// ACADEMY CATEGORY LINKS

document.querySelectorAll("[data-category-link]").forEach(button => {
  button.addEventListener("click", () => {
    const category = button.dataset.categoryLink;

    currentCategory = category;

    document.querySelectorAll("[data-category]").forEach(item => {
      item.classList.toggle(
        "active",
        item.dataset.category === category
      );
    });

    displayArticles();

    document.getElementById("discover").scrollIntoView({
      behavior: "smooth"
    });
  });
});

// NAVIGATION BUTTONS

document.querySelectorAll("[data-scroll]").forEach(button => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.scroll);

    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// MEMORY CHALLENGE

const memoryStart = document.getElementById("memoryStart");
const memorySequence = document.getElementById("memorySequence");
const memoryAnswer = document.getElementById("memoryAnswer");
const memorySubmit = document.getElementById("memorySubmit");
const memoryMessage = document.getElementById("memoryMessage");

let memoryCode = "";

memoryStart.addEventListener("click", () => {
  const digits = "0123456789";

  memoryCode = "";

  for (let i = 0; i < 5; i++) {
    memoryCode += digits[Math.floor(Math.random() * digits.length)];
  }

  memorySequence.textContent = memoryCode;
  memorySequence.hidden = false;
  memoryAnswer.hidden = true;
  memorySubmit.hidden = true;
  memoryMessage.textContent = "Memorise the sequence!";

  memoryStart.disabled = true;

  setTimeout(() => {
    memorySequence.hidden = true;
    memoryAnswer.hidden = false;
    memorySubmit.hidden = false;
    memoryAnswer.value = "";
    memoryMessage.textContent = "Now enter the sequence.";
    memoryStart.disabled = false;
  }, 3500);
});

memorySubmit.addEventListener("click", () => {
  if (!memoryAnswer.value.trim()) {
    memoryMessage.textContent = "Enter your answer first.";
    return;
  }

  if (memoryAnswer.value.trim() === memoryCode) {
    memoryMessage.textContent = "Correct! Great memory work! 🎉";
  } else {
    memoryMessage.textContent = "Not quite! Try another round.";
  }
});

// ATTENTION CHALLENGE

const attentionStart = document.getElementById("attentionStart");
const symbols = document.getElementById("symbols");
const attentionMessage = document.getElementById("attentionMessage");

const symbolRounds = [
  { text: "◆ ● ▲ ◆ ■ ● ◆ ▲", answer: 3 },
  { text: "★ ☆ ★ ● ★ ☆ ★ ●", answer: 4 },
  { text: "▲ ■ ▲ ● ▲ ■ ▲ ● ▲", answer: 5 },
  { text: "● ◆ ■ ● ◆ ■ ● ◆", answer: 3 }
];

attentionStart.addEventListener("click", () => {
  const round = symbolRounds[
    Math.floor(Math.random() * symbolRounds.length)
  ];

  symbols.textContent = round.text;
  attentionMessage.textContent = "How many ◆ symbols can you count?";

  const answer = document.createElement("input");
  answer.type = "number";
  answer.placeholder = "Type your answer";

  const submit = document.createElement("button");
  submit.textContent = "Check answer";

  const oldInput = document.getElementById("attentionInput");
  if (oldInput) oldInput.remove();

  const oldButton = document.getElementById("attentionSubmit");
  if (oldButton) oldButton.remove();

  answer.id = "attentionInput";
  submit.id = "attentionSubmit";

  symbols.after(answer);
  answer.after(submit);

  submit.addEventListener("click", () => {
    if (answer.value === "") {
      attentionMessage.textContent = "Enter a number first.";
    } else if (Number(answer.value) === round.answer) {
      attentionMessage.textContent = "Correct! Sharp observation! 🎯";
    } else {
      attentionMessage.textContent =
        `Good try! The correct count was ${round.answer}.`;
    }
  });
});

// PATTERN CHALLENGE

const patternStart = document.getElementById("patternStart");
const patternQuestion = document.getElementById("patternQuestion");
const patternOptions = document.getElementById("patternOptions");
const patternMessage = document.getElementById("patternMessage");

const patterns = [
  {
    question: "2, 4, 6, 8, ?",
    options: ["9", "10", "12", "14"],
    answer: "10"
  },
  {
    question: "1, 4, 9, 16, ?",
    options: ["20", "24", "25", "30"],
    answer: "25"
  },
  {
    question: "A, C, E, G, ?",
    options: ["H", "I", "J", "K"],
    answer: "I"
  },
  {
    question: "3, 6, 12, 24, ?",
    options: ["36", "42", "48", "50"],
    answer: "48"
  },
  {
    question: "5, 10, 20, 40, ?",
    options: ["45", "60", "70", "80"],
    answer: "80"
  }
];

patternStart.addEventListener("click", () => {
  const round = patterns[
    Math.floor(Math.random() * patterns.length)
  ];

  patternQuestion.textContent = round.question;
  patternOptions.innerHTML = "";
  patternMessage.textContent = "Choose the next item.";

  round.options.forEach(option => {
    const button = document.createElement("button");
    button.textContent = option;

    button.addEventListener("click", () => {
      if (option === round.answer) {
        patternMessage.textContent = "Correct! Pattern recognised! 🧠";
      } else {
        patternMessage.textContent = "Not quite. Give it another thought!";
      }
    });

    patternOptions.appendChild(button);
  });
});

// REACTION CHALLENGE

const reactionStart = document.getElementById("reactionStart");
const reactionArea = document.getElementById("reactionArea");
const reactionMessage = document.getElementById("reactionMessage");

let reactionTimer;
let reactionStarted = 0;
let reactionState = "idle";

reactionStart.addEventListener("click", () => {
  clearTimeout(reactionTimer);

  reactionState = "waiting";
  reactionArea.className = "waiting";
  reactionArea.textContent = "Wait for the green signal...";
  reactionMessage.textContent = "Get ready!";
  reactionStart.disabled = true;

  reactionTimer = setTimeout(() => {
    reactionState = "ready";
    reactionStarted = performance.now();
    reactionArea.className = "ready";
    reactionArea.textContent = "CLICK NOW!";
    reactionMessage.textContent = "Tap the green area!";
  }, 1500 + Math.random() * 2500);
});

reactionArea.addEventListener("click", () => {
  if (reactionState === "waiting") {
    clearTimeout(reactionTimer);
    reactionState = "idle";
    reactionArea.className = "";
    reactionArea.textContent = "Too early!";
    reactionMessage.textContent = "Wait for the green signal next time.";
    reactionStart.disabled = false;
  } else if (reactionState === "ready") {
    const reactionTime = Math.round(performance.now() - reactionStarted);

    reactionState = "idle";
    reactionArea.className = "";
    reactionArea.textContent = `${reactionTime} ms`;
    reactionMessage.textContent = "Your reaction time this round.";
    reactionStart.disabled = false;
  }
});

// DAILY FACTS

const facts = [
  "Your brain contains billions of neurons that communicate through electrical and chemical signals.",
  "The brain continues to process information while you sleep.",
  "Your attention can be influenced by sounds, movement and expectations.",
  "Memories can change when they are recalled and reconstructed.",
  "Learning something new can strengthen connections between neurons.",
  "Emotions and memory interact in several brain systems.",
  "The human brain is constantly adapting to experiences."
];

const dailyFact = document.getElementById("dailyFact");
const newFact = document.getElementById("newFact");

function showRandomFact() {
  const fact = facts[Math.floor(Math.random() * facts.length)];
  dailyFact.textContent = fact;
}

newFact.addEventListener("click", showRandomFact);

// INITIALISE WEBSITE

displayArticles();
showRandomFact();

console.log("MindScope is ready!");