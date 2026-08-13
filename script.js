// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
  {
    question: "When did you first first realized you like me?",
    answers: [
      { text: "the first time we talked", correct: false },
      
      { text: "when i did something dump and you still smiled", correct: false },
      { text: "when i made your love", correct: true },
      { text: "all of the above", correct: false },
    ],
  },
  {
    question: "If i had to describe our love in three words, it would be:",
    answers: [
      { text: "sweet, crazy,home", correct: false },
      { text: "chaotic, funny, real", correct: true },
      { text: "blessing, peace, you", correct: false },
      { text: "all of them", correct: false },
    ],
  },
  {
    question: "What is my favourite thing about YOU?",
    answers: [
      { text: "your smile", correct: false },
      { text: "the way you care", correct: false },
      { text: "how to get when you are sleepy", correct: false },
      { text: "everything", correct: true },
    ],
  },
  {
    question: "What is the first thing i do when i miss you?",
    answers: [
      { text: "check my phone", correct: false },
      { text: "text you HI even though i just did", correct: true },
      { text: "smile for no reason", correct: false },
      { text: "watch something", correct: false},
      
    ],
  },
  {
    question: "complete this: the best part of my day is",
    answers: [
      { text: "talking to you", correct: false },
      { text: "thinking of you", correct: false },
      { text: "the moment you say my name", correct: false },
      { text: "all of the above", correct: true },
    ],
  },
];

// QUIZ STATE VARS
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// event listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
  // reset vars
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = 0;

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}

function showQuestion() {
  // reset state
  answersDisabled = false;

  const currentQuestion = quizQuestions[currentQuestionIndex];

  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  questionText.textContent = currentQuestion.question;

  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    // what is dataset? it's a property of the button element that allows you to store custom data
    button.dataset.correct = answer.correct;

    button.addEventListener("click", selectAnswer);

    answersContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  // optimization check
  if (answersDisabled) return;

  answersDisabled = true;

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  // Here Array.from() is used to convert the NodeList returned by answersContainer.children into an array, this is because the NodeList is not an array and we need to use the forEach method
  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }

  setTimeout(() => {
    currentQuestionIndex++;

    // check if there are more questions or if the quiz is over
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score;

  const percentage = (score / quizQuestions.length) * 100;

  if (percentage === 100) {
    resultMessage.textContent = "Perfect! soon marrying you mukwano 💕💕💕❤️😘 ";
  } else if (percentage >= 80) {
    resultMessage.textContent = "Great mummy 💖💖❤️❤️. your too sweet 🧁 💕";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Good effort hani! 😍😍😍 your ever mine regardless";
  } else if (percentage >= 40) {
    resultMessage.textContent = "Not bad! 💖💖 i really love you";
  } else {
    resultMessage.textContent = "never forget me my babe💝💝, my love for you is in our blood";
  }
}

function restartQuiz() {
  resultScreen.classList.remove("active");

  startQuiz();
}
