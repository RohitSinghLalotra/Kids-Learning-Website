// ================= TOTAL TRACKING =================
let totalScore = 0;

// QUIZ TRACKING
let quizScore = 0;
let quizCorrect = 0;
let quizWrong = 0;

// FRUIT GAME TRACKING
let fruitScore = 0;
let fruitCorrect = 0;
let fruitWrong = 0;

// ================= NAVIGATION =================
function show(id) {
  document
    .querySelectorAll("section")
    .forEach((s) => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");

  if (id === "score") {
    updateFinalScore(); // auto update score page
  }
}

// ================= QUIZ =================
const quizData = [
  { q: "2 + 2 = ?", a: ["3", "4", "5", "6"], correct: "4" },
  {
    q: "Capital of India?",
    a: ["Delhi", "Mumbai", "Pune", "Chennai"],
    correct: "Delhi",
  },
  { q: "5 x 3 = ?", a: ["15", "10", "20", "25"], correct: "15" },
  { q: "Sky color?", a: ["Blue", "Green", "Red", "Yellow"], correct: "Blue" },
  { q: "10 / 2 = ?", a: ["2", "3", "5", "6"], correct: "5" },
  {
    q: "Sun is a?",
    a: ["Planet", "Star", "Moon", "Asteroid"],
    correct: "Star",
  },
  {
    q: "Water freezes at?",
    a: ["0°C", "10°C", "50°C", "100°C"],
    correct: "0°C",
  },
  { q: "Which is animal?", a: ["Car", "Dog", "Chair", "Pen"], correct: "Dog" },
  { q: "3 + 7 = ?", a: ["9", "10", "11", "12"], correct: "10" },
  {
    q: "Earth shape?",
    a: ["Flat", "Round", "Square", "Triangle"],
    correct: "Round",
  },
];

let index = 0;

function loadQuiz() {
  let q = quizData[index];
  document.getElementById("question").innerText = q.q;

  let optDiv = document.getElementById("options");
  optDiv.innerHTML = "";

  q.a.forEach((opt) => {
    let btn = document.createElement("button");
    btn.innerText = opt;
    btn.onclick = () => checkAnswer(opt, btn);
    optDiv.appendChild(btn);
  });
}

function checkAnswer(ans, btn) {
  let correct = quizData[index].correct;

  document.querySelectorAll("#options button").forEach((b) => {
    b.disabled = true;
    if (b.innerText === correct) {
      b.style.background = "#81c784";
    }
  });

  if (ans === correct) {
    document.getElementById("quizResult").innerText = "✅ Correct!";
    quizScore++;
    quizCorrect++;
    totalScore++;
  } else {
    document.getElementById("quizResult").innerText =
      "❌ Wrong! Correct: " + correct;
    btn.style.background = "#ff8a80";
    quizWrong++;
  }

  document.getElementById("liveScore").innerText = "Score: " + quizScore;

  index++;

  setTimeout(() => {
    if (index < quizData.length) {
      loadQuiz();
      document.getElementById("quizResult").innerText = "";
    } else {
      document.getElementById("question").innerText = "🎉 Quiz Completed!";
      document.getElementById("options").innerHTML = "";
    }
  }, 1500);
}

// ================= FRUIT GAME =================
const fruits = [
  {
    name: "apple",
    img: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=200&h=200&fit=crop",
  },
  {
    name: "banana",
    img: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=200&h=200&fit=crop",
  },
  {
    name: "orange",
    img: "https://images.unsplash.com/photo-1547514701-42782101795e?w=200&h=200&fit=crop",
  },
  {
    name: "mango",
    img: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=200&h=200&fit=crop",
  },
  {
    name: "grapes",
    img: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=200&h=200&fit=crop",
  },
];
let currentFruit;

function loadFruit() {
  currentFruit = fruits[Math.floor(Math.random() * fruits.length)];

  const img = document.getElementById("fruitImage");

  img.style.opacity = "0.3";  // dim while loading
  img.src = "";

  img.onload = function () {
    this.style.opacity = "1";  // show once loaded
  };

  img.onerror = function () {
    this.src = "https://placehold.co/150x150?text=" + currentFruit.name;
    this.style.opacity = "1";
  };

  img.src = currentFruit.img;

  document.getElementById("fruitInput").value = "";
  document.getElementById("fruitResult").innerText = "";
}

function checkFruit() {
  let input = document.getElementById("fruitInput").value.toLowerCase().trim();

  if (input === currentFruit.name) {
    document.getElementById("fruitResult").innerText = "✅ Correct!";
    fruitScore++;
    fruitCorrect++;
    totalScore++;

    document.getElementById("fruitScore").innerText = "Score: " + fruitScore;

    setTimeout(loadFruit, 1000);
  } else {
    document.getElementById("fruitResult").innerText = "❌ Wrong! Try again...";
    fruitWrong++;
  }
}

// ================= DRAW =================
let canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");
let drawing = false;

canvas.onmousedown = () => (drawing = true);
canvas.onmouseup = () => (drawing = false);
canvas.onmousemove = (e) => {
  if (!drawing) return;
  ctx.fillRect(e.offsetX, e.offsetY, 4, 4);
};

function clearCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let nIndex = 0;

function loadNumber() {
  document.getElementById("targetNumber").innerText = numbers[nIndex];
}

function nextNumber() {
  nIndex = (nIndex + 1) % numbers.length;
  loadNumber();
  clearCanvas();
}

// ================= SCORE =================
function updateFinalScore() {
  // QUIZ
  document.getElementById("quizScore").innerText = "Score: " + quizScore;
  document.getElementById("quizCorrect").innerText = "Correct: " + quizCorrect;
  document.getElementById("quizWrong").innerText = "Wrong: " + quizWrong;

  // FRUIT GAME
  document.getElementById("fruitGameScore").innerText = "Score: " + fruitScore;
  document.getElementById("fruitCorrect").innerText =
    "Correct: " + fruitCorrect;
  document.getElementById("fruitWrong").innerText = "Wrong: " + fruitWrong;

  // TOTAL
  let totalCorrect = quizCorrect + fruitCorrect;
  let totalWrong = quizWrong + fruitWrong;

  document.getElementById("totalScore").innerText =
    "Total Score: " + totalScore;
  document.getElementById("totalCorrect").innerText =
    "Total Correct: " + totalCorrect;
  document.getElementById("totalWrong").innerText =
    "Total Wrong: " + totalWrong;
}

// ================= INIT =================
loadQuiz();
loadFruit();
loadNumber();
