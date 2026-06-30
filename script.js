const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");

const progress = document.getElementById("progress");
const progressBar = document.getElementById("progress-bar");

const timerElement = document.getElementById("timer");

const scoreElement = document.getElementById("score");
const messageElement = document.getElementById("message");

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let timer;
let timeLeft = 15;

// Start Quiz
startBtn.addEventListener("click", () => {
    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    loadQuestion();
});

// Load Question
function loadQuestion() {

    clearInterval(timer);

    timeLeft = 15;
    timerElement.textContent = timeLeft;

    const q = quizData[currentQuestion];

    progress.textContent =
        `Question ${currentQuestion + 1} / ${quizData.length}`;

    progressBar.style.width =
        ((currentQuestion) / quizData.length) * 100 + "%";

    questionElement.textContent = q.question;

    optionsElement.innerHTML = "";

    selectedAnswer = null;

    q.options.forEach((option, index) => {

        const button = document.createElement("div");

        button.classList.add("option");

        button.innerText = option;

        button.addEventListener("click", () => selectAnswer(button, index));

        optionsElement.appendChild(button);

    });

    startTimer();
}

// Timer
function startTimer() {

    timer = setInterval(() => {

        timeLeft--;

        timerElement.textContent = timeLeft;

        if (timeLeft <= 0) {

            clearInterval(timer);

            nextQuestion();

        }

    }, 1000);

}

// Select Answer
function selectAnswer(button, index) {

    const options = document.querySelectorAll(".option");

    options.forEach(option =>
        option.classList.remove("selected")
    );

    button.classList.add("selected");

    selectedAnswer = index;

}

// Next Button
nextBtn.addEventListener("click", nextQuestion);

// Next Question
function nextQuestion() {

    clearInterval(timer);

    if (selectedAnswer === quizData[currentQuestion].answer) {

        score++;

    }

    currentQuestion++;

    if (currentQuestion < quizData.length) {

        loadQuestion();

    } else {

        showResult();

    }

}

// Result Screen
function showResult() {

    quizScreen.classList.remove("active");

    resultScreen.classList.add("active");

    progressBar.style.width = "100%";

    scoreElement.innerHTML =
        `${score} / ${quizData.length}`;

    const percentage =
        (score / quizData.length) * 100;

    if (percentage >= 90) {

        messageElement.innerHTML =
            "🏆 Excellent! Outstanding Performance.";

    }

    else if (percentage >= 70) {

        messageElement.innerHTML =
            "🎉 Great Job! Keep Learning.";

    }

    else if (percentage >= 50) {

        messageElement.innerHTML =
            "👍 Good Effort! Practice More.";

    }

    else {

        messageElement.innerHTML =
            "📚 Keep Practicing. You'll Improve.";

    }

    // High Score
    let highScore = localStorage.getItem("highScore");

    if (!highScore || score > highScore) {

        localStorage.setItem("highScore", score);

    }

}

// Restart
restartBtn.addEventListener("click", () => {

    currentQuestion = 0;

    score = 0;

    selectedAnswer = null;

    resultScreen.classList.remove("active");

    startScreen.classList.add("active");

});