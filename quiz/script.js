const questions = [
  { question: "What does HTML stand for?", options: ["HyperText Markup Language", "HighText Machine Language", "Hyper Transfer Markup Language", "None"], answer: 0 },
  { question: "Which language is used for styling web pages?", options: ["HTML", "CSS", "Python", "Java"], answer: 1 },
  { question: "Which language is used for web apps?", options: ["PHP", "Python", "JavaScript", "All of these"], answer: 3 },
  { question: "Inside which HTML element do we put the JavaScript?", options: ["<script>", "<js>", "<javascript>", "<code>"], answer: 0 }
];

let currentQuestion = 0;
let score = 0;
let initialBox = null;

async function startQuiz() {
  document.getElementById("home").classList.add("hide");
  document.getElementById("quiz").classList.remove("hide");
  await startCamera();
  await loadModels();
  monitorFace();
  loadQuestion(); // ✅ Quiz सुरू होतो इथे!
}

function loadQuestion() {
  const q = questions[currentQuestion];
  document.getElementById("question").innerText = q.question;

  let optionsHtml = "";
  q.options.forEach((opt, index) => {
    optionsHtml += `<button onclick="checkAnswer(${index})">${opt}</button>`;
  });

  document.getElementById("options").innerHTML = optionsHtml;
  document.getElementById("nextBtn").classList.add("hide");
}

function checkAnswer(selected) {
  if (selected === questions[currentQuestion].answer) {
    score++;
  }
  document.querySelectorAll("#options button").forEach(btn => btn.disabled = true);
  document.getElementById("nextBtn").classList.remove("hide");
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
  initialBox = null;
  document.getElementById("result").classList.add("hide");
  document.getElementById("home").classList.remove("hide");
}

async function startCamera() {
  const video = document.getElementById("camera");
  video.classList.remove("hide");
  const stream = await navigator.mediaDevices.getUserMedia({ video: true });
  video.srcObject = stream;
}

async function loadModels() {
  await faceapi.nets.tinyFaceDetector.loadFromUri('https://justadudewhohacks.github.io/face-api.js/models');
}

function monitorFace() {
  const video = document.getElementById("camera");
  setInterval(async () => {
    const detection = await faceapi.detectSingleFace(video, new faceapi.TinyFaceDetectorOptions());
    if (detection) {
      const box = detection.box;
      if (!initialBox) {
        initialBox = box;
      } else {
        const dx = Math.abs(box.x - initialBox.x);
        const dy = Math.abs(box.y - initialBox.y);
        if (dx > 30 || dy > 30) {
          console.log("Face moved — auto-saving test");
          showResult();
        }
      }
    }
  }, 1500);
}