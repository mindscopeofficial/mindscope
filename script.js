
// ==========================================
// MINDSCOPE: THE CURIOSITY PLAYGROUND
// ==========================================

// Smooth navigation
document.querySelectorAll("[data-scroll]").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById(button.dataset.scroll)?.scrollIntoView({
      behavior: "smooth"
    });
  });
});

// ==========================================
// MEMORY ARENA
// ==========================================

const memoryStart = document.getElementById("memoryStart");
const memorySubmit = document.getElementById("memorySubmit");
const memorySequence = document.getElementById("memorySequence");
const memoryAnswer = document.getElementById("memoryAnswer");
const memoryMessage = document.getElementById("memoryMessage");

let secretSequence = "";

memoryStart.addEventListener("click", () => {
  secretSequence = Array.from({length: 5}, () =>
    Math.floor(Math.random() * 10)
  ).join("");

  memoryMessage.textContent = "Memorise this sequence!";
  memorySequence.hidden = false;
  memorySequence.textContent = secretSequence;
  memoryAnswer.hidden = true;
  memorySubmit.hidden = true;
  memoryStart.disabled = true;

  setTimeout(() => {
    memorySequence.hidden = true;
    memoryAnswer.hidden = false;
    memorySubmit.hidden = false;
    memoryAnswer.value = "";
    memoryAnswer.focus();
    memoryMessage.textContent = "Now enter the sequence you remember.";
    memoryStart.disabled = false;
  }, 4000);
});

memorySubmit.addEventListener("click", () => {
  if (!secretSequence) return;

  if (memoryAnswer.value.trim() === secretSequence) {
    memoryMessage.textContent = "🎉 Perfect memory! You got it right.";
  } else {
    memoryMessage.textContent = "Not quite! The sequence was " + secretSequence + ". Try again!";
  }

  memorySequence.hidden = false;
  memorySequence.textContent = secretSequence;
  memoryAnswer.hidden = true;
  memorySubmit.hidden = true;
});

// ==========================================
// VISUAL ATTENTION CHALLENGE
// ==========================================

const symbols = document.getElementById("symbols");
const attentionMessage = document.getElementById("attentionMessage");
const attentionStart = document.getElementById("attentionStart");

function newAttentionChallenge() {
  symbols.innerHTML = "";
  attentionMessage.textContent = "";

  const normal = "●";
  const different = "○";
  const oddPosition = Math.floor(Math.random() * 12);

  for (let i = 0; i < 12; i++) {
    const button = document.createElement("button");
    button.textContent = i === oddPosition ? different : normal;

    button.addEventListener("click", () => {
      if (i === oddPosition) {
        attentionMessage.textContent = "🎯 You spotted it! Excellent observation.";
      } else {
        attentionMessage.textContent = "Not that one! Give it another look.";
      }
    });

    symbols.appendChild(button);
  }
}

attentionStart.addEventListener("click", newAttentionChallenge);
newAttentionChallenge();

// ==========================================
// PATTERN EXPLORER
// ==========================================

const patternQuestion = document.getElementById("patternQuestion");
const patternOptions = document.getElementById("patternOptions");
const patternMessage = document.getElementById("patternMessage");
const patternStart = document.getElementById("patternStart");

const patterns = [
  {
    question: "2, 4, 6, 8, ?",
    answer: "10",
    choices: ["9", "10", "12", "14"],
    explanation: "The numbers increase by 2 each time."
  },
  {
    question: "3, 6, 12, 24, ?",
    answer: "48",
    choices: ["36", "42", "48", "50"],
    explanation: "Each number is multiplied by 2."
  },
  {
    question: "1, 4, 9, 16, ?",
    answer: "25",
    choices: ["20", "24", "25", "36"],
    explanation: "These are square numbers: 1², 2², 3², 4², 5²."
  },
  {
    question: "5, 10, 20, 40, ?",
    answer: "80",
    choices: ["60", "70", "80", "100"],
    explanation: "Each number doubles."
  },
  {
    question: "2, 5, 10, 17, ?",
    answer: "26",
    choices: ["22", "24", "26", "28"],
    explanation: "The gaps are 3, 5, 7 and then 9."
  }
];

function newPattern() {
  const selected = patterns[Math.floor(Math.random() * patterns.length)];

  patternQuestion.textContent = selected.question + " What comes next?";
  patternOptions.innerHTML = "";
  patternMessage.textContent = "";

  selected.choices.forEach(choice => {
    const button = document.createElement("button");
    button.textContent = choice;

    button.addEventListener("click", () => {
      patternMessage.textContent =
        choice === selected.answer
          ? "🎉 Correct! " + selected.explanation
          : "Not quite. " + selected.explanation;

      patternOptions.querySelectorAll("button").forEach(item => {
        item.disabled = true;
      });
    });

    patternOptions.appendChild(button);
  });
}

patternStart.addEventListener("click", newPattern);
newPattern();

// ==========================================
// REACTION LAB
// ==========================================

const reactionArea = document.getElementById("reactionArea");
const reactionStart = document.getElementById("reactionStart");
const reactionMessage = document.getElementById("reactionMessage");

let reactionTimer;
let reactionStartTime = 0;
let reactionState = "idle";

reactionStart.addEventListener("click", () => {
  clearTimeout(reactionTimer);
  reactionState = "waiting";
  reactionArea.textContent = "Wait for GREEN...";
  reactionArea.style.background = "#8a5425";
  reactionMessage.textContent = "Stay ready!";
  reactionStart.disabled = true;

  const delay = 1500 + Math.random() * 3500;

  reactionTimer = setTimeout(() => {
    reactionState = "ready";
    reactionStartTime = performance.now();
    reactionArea.textContent = "CLICK NOW!";
    reactionArea.style.background = "#176d54";
  }, delay);
});

reactionArea.addEventListener("click", () => {
  if (reactionState === "waiting") {
    clearTimeout(reactionTimer);
    reactionState = "idle";
    reactionArea.textContent = "Too early!";
    reactionArea.style.background = "#73344c";
    reactionMessage.textContent = "Wait until the green signal appears.";
    reactionStart.disabled = false;
  } else if (reactionState === "ready") {
    const elapsed = Math.round(performance.now() - reactionStartTime);
    reactionState = "idle";
    reactionArea.textContent = elapsed + " ms";
    reactionArea.style.background = "#182337";
    reactionMessage.textContent = "Your reaction time was " + elapsed + " milliseconds. Try again!";
    reactionStart.disabled = false;
  }
});

// ==========================================
// DISCOVERY LIBRARY
// ==========================================

const articles = [
  {
    title: "Why Do We Get Déjà Vu?",
    category: "Brain Science",
    description: "That strange feeling that you've experienced this exact moment before.",
    content: "Déjà vu is the feeling that a new situation seems strangely familiar. Researchers have proposed that it may involve how the brain processes familiarity and memory. The exact explanation is still being investigated."
  },
  {
    title: "Why Do Songs Get Stuck in Our Heads?",
    category: "Memory",
    description: "The science behind those endlessly repeating melodies.",
    content: "An earworm is a tune that repeats involuntarily in your mind. Catchy melodies, repetition and recent listening can all contribute. Your brain may replay a musical fragment even when you're not listening to it."
  },
  {
    title: "Why Do We Dream?",
    category: "Dreams",
    description: "Explore the mysterious world of sleeping brains.",
    content: "Dreams occur during sleep and can involve memories, emotions and imaginative scenes. Scientists study their possible roles in memory and emotional processing, but no single explanation accounts for every dream."
  },
  {
    title: "Why Do We Copy Other People?",
    category: "Behaviour",
    description: "Discover why people sometimes mirror each other's actions.",
    content: "People sometimes unconsciously copy gestures, expressions and speech patterns. This is often called behavioural mimicry. It can happen during ordinary social interaction and may help people feel connected."
  },
  {
    title: "The Spotlight Effect",
    category: "Cognitive Biases",
    description: "Do people notice your little mistakes as much as you think?",
    content: "The spotlight effect is our tendency to overestimate how much other people notice our appearance or actions. Research suggests that others are often less focused on us than we imagine."
  },
  {
    title: "How Does Memory Work?",
    category: "Memory",
    description: "Your memories are more complicated than a recording.",
    content: "Memory involves encoding, storing and retrieving information. Remembering is not simply replaying a perfect recording. Memories can change as they are recalled and connected with new information."
  },
  {
    title: "Why Do We Laugh?",
    category: "Emotions",
    description: "Laughter is more than a response to jokes.",
    content: "Laughter can happen during humour, surprise and social interaction. It is also a way people communicate with one another. Researchers study its social and emotional roles."
  },
  {
    title: "The Confirmation Bias",
    category: "Cognitive Biases",
    description: "Why do we notice evidence that agrees with us?",
    content: "Confirmation bias describes the tendency to seek, interpret or remember information in ways that support existing beliefs. Looking for alternative explanations can help us examine our assumptions."
  },
  {
    title: "Why Do We Forget Names?",
    category: "Memory",
    description: "That awkward moment when a name disappears.",
    content: "Remembering a name requires attention and retrieval. If we are distracted when introduced to someone, the name may never be encoded strongly. This is a common memory experience."
  },
  {
    title: "What Is the Placebo Effect?",
    category: "Brain Science",
    description: "How expectations can influence experiences.",
    content: "The placebo effect describes changes in reported symptoms or other outcomes associated with receiving an inactive treatment. Expectations and the treatment context can influence how people experience symptoms."
  },
  {
    title: "Why Does Time Feel Faster Sometimes?",
    category: "Brain Science",
    description: "Why an afternoon can disappear in a blink.",
    content: "Our sense of time is influenced by attention, emotion, activity and memory. A busy or familiar day can feel different in retrospect from a day full of new experiences."
  },
  {
    title: "How Do Emotions Influence Decisions?",
    category: "Emotions",
    description: "Discover the relationship between feelings and choices.",
    content: "Emotions can influence what we notice, what we value and how we evaluate options. They are part of decision-making rather than simply obstacles to rational thinking."
  }
];

const articleGrid = document.getElementById("articleGrid");
const search = document.getElementById("search");
const filters = document.getElementById("filters");
const articleCount = document.getElementById("articleCount");
const reader = document.getElementById("reader");
const articleContent = document.getElementById("articleContent");

let activeCategory = "All";

function renderArticles() {
  const query = search.value.toLowerCase();

  const filtered = articles.filter(article => {
    const matchesCategory =
      activeCategory === "All" || article.category === activeCategory;

    const matchesSearch =
      article.title.toLowerCase().includes(query) ||
      article.description.toLowerCase().includes(query) ||
      article.category.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  articleGrid.innerHTML = "";

  filtered.forEach(article => {
    const card = document.createElement("div");
    card.className = "card";

    const category = document.createElement("span");
    category.textContent = "✦ " + article.category;

    const title = document.createElement("h3");
    title.textContent = article.title;

    const description = document.createElement("p");
    description.textContent = article.description;

    const button = document.createElement("button");
    button.textContent = "Discover →";

    button.addEventListener("click", () => openArticle(article));

    card.append(category, title, description, button);
    articleGrid.appendChild(card);
  });

  articleCount.textContent =
    filtered.length + " discoveries to explore";
}

function openArticle(article) {
  articleGrid.parentElement.hidden = true;
  reader.hidden = false;

  articleContent.innerHTML = "";

  const category = document.createElement("p");
  category.textContent = "✦ " + article.category;

  const title = document.createElement("h2");
  title.textContent = article.title;

  const description = document.createElement("p");
  description.textContent = article.description;

  const content = document.createElement("p");
  content.textContent = article.content;

  articleContent.append(category, title, description, content);

  reader.scrollIntoView({behavior: "smooth"});
}

function closeArticle() {
  reader.hidden = true;
  articleGrid.parentElement.hidden = false;
  articleGrid.scrollIntoView({behavior: "smooth"});
}

document.getElementById("backToLibrary").addEventListener("click", closeArticle);
document.getElementById("backToTopics").addEventListener("click", closeArticle);

search.addEventListener("input", renderArticles);

filters.querySelectorAll("button").forEach(button => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;

    filters.querySelectorAll("button").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    renderArticles();
  });
});

renderArticles();

// ==========================================
// DAILY CURIOSITY FACTS
// ==========================================

const facts = [
  "Your brain uses electrical and chemical signals to communicate.",
  "Your sense of smell is closely connected to brain areas involved in memory and emotion.",
  "Your brain continues changing as you learn new things.",
  "Your eyes make tiny movements even when you think you're looking steadily.",
  "Music can influence mood and attention.",
  "Your brain receives information from many senses at once.",
  "Sleep plays an important role in memory and learning.",
  "Human attention is limited, which is why distractions can interrupt tasks."
];

const dailyFact = document.getElementById("dailyFact");
const newFact = document.getElementById("newFact");

newFact.addEventListener("click", () => {
  const current = dailyFact.textContent;
  let next;

  do {
    next = facts[Math.floor(Math.random() * facts.length)];
  } while (next === current);

  dailyFact.textContent = next;
});

// ==========================================
// END OF MINDSCOPE
// ==========================================
