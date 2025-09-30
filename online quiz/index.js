const questions = [
  {
    question: "What does HTML stand for?",
    options: ["HyperText Markup Language", "HighText Machine Language", "Hyper Transfer Markup Language", "None"],
    answer: 0
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "CSS", "Python", "Java"],
    answer: 1
  },
  {
    question: "Which language is used for web apps?",
    options: ["PHP", "Python", "JavaScript", "All of these"],
    answer: 3
  }
];

let currentQuestion = 0;
let score = 0;

function startQuiz() {
  document.getElementById("home").classList.add("hide");
  document.getElementById("quiz").classList.remove("hide");
  loadQuestion();
}

function loadQuestion() {
  const q = questions[currentQuestion];
  document.getElementById("question").innerText = q.question;

  let optionsHtml = "";
  q.options.forEach((opt, index) => {
    optionsHtml += `<button onclick="checkAnswer(${index})">${opt}</button>`;
  });

  document.getElementById("options").innerHTML = optionsHtml;
}

function checkAnswer(selected) {
  if (selected === questions[currentQuestion].answer) {
    score++;
  }
  document.querySelectorAll("#options button").forEach(btn => btn.disabled = true);
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  document.getElementById("quiz").classList.add("hide");
  document.getElementById("result").classList.remove("hide");
  document.getElementById("score").innerText = `You scored ${score} out of ${questions.length}`;
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  document.getElementById("result").classList.add("hide");
  document.getElementById("home").classList.remove("hide");
}
