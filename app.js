const questions = [
  { topic: "Mechanics", icon: "F", difficulty: "Medium", question: "A 5 kg block accelerates at 2 m/s². What net force acts on it?", options: ["2.5 N", "10 N", "7 N", "20 N"], answer: 1, solved: true },
  { topic: "Thermodynamics", icon: "T", difficulty: "Easy", question: "At constant pressure, which law relates volume and temperature?", options: ["Boyle's law", "Charles's law", "Ohm's law", "Hooke's law"], answer: 1, solved: true },
  { topic: "Electricity", icon: "∿", difficulty: "Hard", question: "Two 4 Ω resistors are connected in parallel. What is their equivalent resistance?", options: ["8 Ω", "4 Ω", "2 Ω", "1 Ω"], answer: 2, solved: false },
  { topic: "Waves", icon: "λ", difficulty: "Easy", question: "The speed of a wave equals frequency multiplied by what?", options: ["Amplitude", "Period", "Wavelength", "Energy"], answer: 2, solved: true },
  { topic: "Optics", icon: "◉", difficulty: "Medium", question: "What happens to light as it enters a denser medium?", options: ["It speeds up", "It slows down", "Its frequency increases", "It stops"], answer: 1, solved: false },
  { topic: "Modern Physics", icon: "e", difficulty: "Hard", question: "The minimum frequency needed to emit electrons from a metal is called:", options: ["Plank frequency", "Threshold frequency", "Resonant frequency", "Critical frequency"], answer: 1, solved: false },
  { topic: "Mechanics", icon: "F", difficulty: "Easy", question: "Which quantity is measured in joules?", options: ["Force", "Power", "Energy", "Momentum"], answer: 2, solved: true },
  { topic: "Electricity", icon: "∿", difficulty: "Medium", question: "A 12 V battery supplies 3 A of current. What is the resistance?", options: ["36 Ω", "15 Ω", "9 Ω", "4 Ω"], answer: 3, solved: false },
  { topic: "Waves", icon: "λ", difficulty: "Medium", question: "If a 500 Hz source produces a 0.68 m wavelength, what is the wave speed?", options: ["340 m/s", "735 m/s", "170 m/s", "500 m/s"], answer: 0, solved: false },
  { topic: "Thermodynamics", icon: "T", difficulty: "Hard", question: "The change in internal energy for an isolated system is:", options: ["Positive", "Negative", "Zero", "Always infinite"], answer: 2, solved: false },
  { topic: "Mechanics", icon: "F", difficulty: "Hard", question: "A satellite in circular orbit has constant:", options: ["Velocity", "Acceleration", "Speed", "Direction"], answer: 2, solved: false },
  { topic: "Optics", icon: "◉", difficulty: "Easy", question: "The angle of incidence equals the angle of reflection. This is:", options: ["Snell's law", "The law of reflection", "Newton's third law", "Malus's law"], answer: 1, solved: false },
  { topic: "Modern Physics", icon: "e", difficulty: "Medium", question: "Which particle has a negative elementary charge?", options: ["Proton", "Neutron", "Electron", "Photon"], answer: 2, solved: false },
  { topic: "Electricity", icon: "∿", difficulty: "Easy", question: "Electric current is the rate of flow of:", options: ["Charge", "Voltage", "Energy", "Resistance"], answer: 0, solved: false },
  { topic: "Waves", icon: "λ", difficulty: "Hard", question: "At a fixed end, a pulse is reflected:", options: ["In phase", "Out of phase", "Without change", "As a standing wave only"], answer: 1, solved: false },
  { topic: "Mechanics", icon: "F", difficulty: "Medium", question: "Which force provides centripetal acceleration for a car turning on a flat road?", options: ["Gravity", "Normal force", "Friction", "Drag"], answer: 2, solved: false },
  { topic: "Thermodynamics", icon: "T", difficulty: "Medium", question: "Heat transfer through direct molecular collisions is:", options: ["Convection", "Radiation", "Conduction", "Insulation"], answer: 2, solved: false },
  { topic: "Optics", icon: "◉", difficulty: "Hard", question: "A convex lens used by a farsighted person is:", options: ["Diverging", "Converging", "Plane", "Cylindrical only"], answer: 1, solved: false },
  { topic: "Modern Physics", icon: "e", difficulty: "Easy", question: "Light can behave as both a wave and a:", options: ["Solid", "Particle", "Field", "Mass"], answer: 1, solved: false },
  { topic: "Electricity", icon: "∿", difficulty: "Hard", question: "A 2 μF capacitor has 100 V across it. Stored energy is:", options: ["0.01 J", "0.1 J", "10 J", "100 J"], answer: 0, solved: false },
  { topic: "Mechanics", icon: "F", difficulty: "Easy", question: "Momentum is the product of mass and:", options: ["Acceleration", "Velocity", "Force", "Distance"], answer: 1, solved: false },
  { topic: "Waves", icon: "λ", difficulty: "Easy", question: "The time for one complete oscillation is called:", options: ["Frequency", "Amplitude", "Period", "Phase"], answer: 2, solved: false },
  { topic: "Thermodynamics", icon: "T", difficulty: "Easy", question: "Absolute zero is approximately:", options: ["0 °C", "−273 °C", "−100 °C", "273 °C"], answer: 1, solved: false },
  { topic: "Optics", icon: "◉", difficulty: "Medium", question: "A prism separates white light because of:", options: ["Reflection", "Dispersion", "Interference", "Polarization"], answer: 1, solved: false }
];

let activeTopic = "All";
let activeDifficulty = "All";
let quizIndex = 0;
let quizSet = [];

const topicFilters = document.querySelector("#topicFilters");
const questionList = document.querySelector("#questionList");
const searchInput = document.querySelector("#searchInput");

function topicCounts() {
  const counts = {};
  questions.forEach(q => counts[q.topic] = (counts[q.topic] || 0) + 1);
  return counts;
}

function renderTopics() {
  const counts = topicCounts();
  const items = [["All", questions.length], ...Object.entries(counts)];
  topicFilters.innerHTML = items.map(([topic, count]) => `
    <button class="topic-button ${topic === activeTopic ? "active" : ""}" data-topic="${topic}" type="button">
      <span class="dot"></span><span>${topic}</span><span class="count">${count}</span>
    </button>`).join("");
}

function renderQuestions() {
  const term = searchInput.value.trim().toLowerCase();
  const filtered = questions.filter(q =>
    (activeTopic === "All" || q.topic === activeTopic) &&
    (activeDifficulty === "All" || q.difficulty === activeDifficulty) &&
    (!term || `${q.topic} ${q.question}`.toLowerCase().includes(term))
  );

  questionList.innerHTML = filtered.length ? filtered.map(q => {
    const index = questions.indexOf(q);
    return `<article class="question-card">
      <div class="question-icon">${q.icon}</div>
      <div><div class="question-meta"><span>${q.topic}</span><span>•</span><span class="tag ${q.difficulty.toLowerCase()}">${q.difficulty}</span></div>
      <h3>${q.question}</h3></div>
      <button class="solved ${q.solved ? "done" : ""}" data-index="${index}" title="Mark solved" type="button">${q.solved ? "✓" : ""}</button>
    </article>`;
  }).join("") : `<div class="empty">No questions match those filters.</div>`;

  document.querySelector("#totalCount").textContent = questions.length;
  updateStats();
}

function updateStats() {
  const solved = questions.filter(q => q.solved).length;
  document.querySelector("#solvedCount").textContent = solved;
}

topicFilters.addEventListener("click", event => {
  const button = event.target.closest(".topic-button");
  if (!button) return;
  activeTopic = button.dataset.topic;
  renderTopics();
  renderQuestions();
});

document.querySelector(".difficulty-tabs").addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  activeDifficulty = button.dataset.difficulty;
  document.querySelectorAll(".difficulty-tabs button").forEach(b => b.classList.toggle("active", b === button));
  renderQuestions();
});

searchInput.addEventListener("input", renderQuestions);
questionList.addEventListener("click", event => {
  const button = event.target.closest(".solved");
  if (!button) return;
  const q = questions[Number(button.dataset.index)];
  q.solved = !q.solved;
  renderQuestions();
});

document.querySelector("#clearFilters").addEventListener("click", () => {
  activeTopic = "All";
  activeDifficulty = "All";
  searchInput.value = "";
  document.querySelectorAll(".difficulty-tabs button").forEach(b => b.classList.toggle("active", b.dataset.difficulty === "All"));
  renderTopics();
  renderQuestions();
});

function openQuiz() {
  quizSet = [...questions].sort(() => Math.random() - 0.5).slice(0, 10);
  quizIndex = 0;
  showQuizQuestion();
  document.querySelector("#quizModal").showModal();
}

function showQuizQuestion() {
  const q = quizSet[quizIndex];
  document.querySelector("#quizCounter").textContent = `Question ${quizIndex + 1} of ${quizSet.length}`;
  document.querySelector("#quizProgress").style.width = `${((quizIndex + 1) / quizSet.length) * 100}%`;
  document.querySelector("#quizTopic").textContent = q.topic;
  document.querySelector("#quizQuestion").textContent = q.question;
  document.querySelector("#quizFeedback").textContent = "";
  document.querySelector("#nextQuestion").disabled = true;
  document.querySelector("#nextQuestion").textContent = quizIndex === quizSet.length - 1 ? "Finish quiz" : "Next question";
  document.querySelector("#quizOptions").innerHTML = q.options.map((option, i) => `<button class="option" type="button" data-option="${i}">${String.fromCharCode(65 + i)}. &nbsp;${option}</button>`).join("");
}

document.querySelector("#quizOptions").addEventListener("click", event => {
  const button = event.target.closest(".option");
  if (!button || document.querySelector("#nextQuestion").disabled === false) return;
  const selected = Number(button.dataset.option);
  const q = quizSet[quizIndex];
  const buttons = [...document.querySelectorAll(".option")];
  buttons.forEach((b, i) => {
    b.disabled = true;
    if (i === q.answer) b.classList.add("correct");
  });
  if (selected !== q.answer) button.classList.add("wrong");
  else q.solved = true;
  document.querySelector("#quizFeedback").textContent = selected === q.answer ? "Correct — excellent work!" : `The correct answer is ${q.options[q.answer]}.`;
  document.querySelector("#nextQuestion").disabled = false;
  renderQuestions();
});

document.querySelector("#nextQuestion").addEventListener("click", () => {
  if (quizIndex < quizSet.length - 1) {
    quizIndex++;
    showQuizQuestion();
  } else {
    document.querySelector("#quizModal").close();
  }
});

document.querySelector("#startQuiz").addEventListener("click", openQuiz);
document.querySelector("#randomButton").addEventListener("click", () => {
  activeTopic = "All";
  activeDifficulty = "All";
  searchInput.value = "";
  renderTopics();
  renderQuestions();
  openQuiz();
});

renderTopics();
renderQuestions();
