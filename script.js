// Screen Elements
const selectionScreen = document.getElementById('selection-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

// UI Elements
const examTitle = document.getElementById('exam-title');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextBtn = document.getElementById('next-btn');
const quitBtn = document.getElementById('quit-btn');
const progressText = document.getElementById('progress-text');
const progressBar = document.getElementById('progress-bar');
const restartBtn = document.getElementById('restart-btn');

// Live Tracker UI
const liveScoreVal = document.getElementById('live-score-val');
const timerDisplay = document.getElementById('timer-display');

// Analytics UI
const finalScore = document.getElementById('final-score');
const finalAccuracy = document.getElementById('final-accuracy');
const finalTime = document.getElementById('final-time');
const finalAttempted = document.getElementById('final-attempted');
const finalIncorrect = document.getElementById('final-incorrect');
const finalSkipped = document.getElementById('final-skipped');
const feedbackText = document.getElementById('feedback-text');

// Logic State Variables
let currentSet = [];
let currentQuestionIndex = 0;
let score = 0;
let attempted = 0;
let incorrect = 0;

// Timer Variables
let timerInterval;
const TOTAL_TIME = 3600; // 60 minutes in seconds
let timeRemaining = TOTAL_TIME; 

// Organize data (150 flat questions -> 5 sets of 30)
const groupedSets = [];
const QUESTIONS_PER_SET = 30;
for (let i = 0; i < quizData.length; i += QUESTIONS_PER_SET) {
    groupedSets.push(quizData.slice(i, i + QUESTIONS_PER_SET));
}

// Event Listeners
document.querySelectorAll('.set-btn').forEach(button => {
    button.addEventListener('click', (e) => {
        const setIndex = parseInt(e.target.dataset.set);
        startQuiz(setIndex, e.target.innerText);
    });
});

function switchScreen(activeScreen) {
    selectionScreen.classList.remove('active');
    quizScreen.classList.remove('active');
    resultScreen.classList.remove('active');
    
    setTimeout(() => {
        selectionScreen.classList.add('hidden');
        quizScreen.classList.add('hidden');
        resultScreen.classList.add('hidden');
        
        activeScreen.classList.remove('hidden');
        activeScreen.classList.add('active');
    }, 10); 
}

function formatTime(seconds) {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
}

function startTimer() {
    clearInterval(timerInterval);
    timeRemaining = TOTAL_TIME;
    timerDisplay.classList.remove('warning');
    timerDisplay.innerText = formatTime(timeRemaining);
    
    timerInterval = setInterval(() => {
        timeRemaining--;
        timerDisplay.innerText = formatTime(timeRemaining);

        // Warning state at 5 minutes
        if (timeRemaining <= 300) {
            timerDisplay.classList.add('warning');
        }

        // Auto submit when time is up
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            showResults(); 
        }
    }, 1000);
}

function startQuiz(setIndex, title) {
    currentSet = groupedSets[setIndex];
    currentQuestionIndex = 0;
    
    // Reset Analytics
    score = 0;
    attempted = 0;
    incorrect = 0;
    liveScoreVal.innerText = score;
    examTitle.innerText = title;
    
    switchScreen(quizScreen);
    startTimer();
    loadQuestion();
}

function loadQuestion() {
    nextBtn.classList.add('hidden');
    optionsContainer.innerHTML = ''; 
    
    const currentQ = currentSet[currentQuestionIndex];
    questionText.innerText = currentQ.question;
    
    const progressNum = currentQuestionIndex + 1;
    progressText.innerText = `${progressNum} / ${currentSet.length}`;
    progressBar.style.width = `${((progressNum - 1) / currentSet.length) * 100}%`;

    currentQ.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('option-btn');
        button.dataset.index = index;
        button.addEventListener('click', selectAnswer);
        optionsContainer.appendChild(button);
    });
}

function selectAnswer(e) {
    const selectedButton = e.target;
    const selectedIndex = parseInt(selectedButton.dataset.index);
    const correctIndex = currentSet[currentQuestionIndex].correctIndex;
    const allButtons = optionsContainer.children;

    attempted++;

    if (selectedIndex === correctIndex) {
        selectedButton.classList.add('correct');
        score++;
        liveScoreVal.innerText = score; // Update Live Score
    } else {
        selectedButton.classList.add('incorrect');
        incorrect++;
        allButtons[correctIndex].classList.add('correct'); // Highlight correct
    }

    // Disable options
    Array.from(allButtons).forEach(button => {
        button.disabled = true;
    });

    nextBtn.classList.remove('hidden');
}

nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentSet.length) {
        loadQuestion();
    } else {
        showResults();
    }
});

// Quit button manually triggers results
quitBtn.addEventListener('click', () => {
    showResults();
});

function showResults() {
    clearInterval(timerInterval); // Stop timer
    switchScreen(resultScreen);
    
    const timeSpentSeconds = TOTAL_TIME - timeRemaining;
    const skipped = currentSet.length - attempted;
    const accuracy = attempted > 0 ? Math.round((score / attempted) * 100) : 0;

    // Populate Analytics Grid
    finalScore.innerText = `${score}/${currentSet.length}`;
    finalAccuracy.innerText = `${accuracy}%`;
    finalTime.innerText = formatTime(timeSpentSeconds);
    finalAttempted.innerText = attempted;
    finalIncorrect.innerText = incorrect;
    finalSkipped.innerText = skipped;
    
    // Dynamic Feedback
    if (timeRemaining <= 0) {
        feedbackText.innerText = "Time's up! Here is how you did.";
    } else if (score === currentSet.length) {
        feedbackText.innerText = "Flawless! Perfect score.";
    } else if (accuracy >= 80) {
        feedbackText.innerText = "Excellent performance. You are well prepared.";
    } else if (accuracy >= 50) {
        feedbackText.innerText = "Good effort. Review your incorrect answers.";
    } else {
        feedbackText.innerText = "Keep studying the material and try again!";
    }
}

restartBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    switchScreen(selectionScreen);
});