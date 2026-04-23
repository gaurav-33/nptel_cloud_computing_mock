// --- DOM Elements ---
const homeScreen = document.getElementById('home-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const examTitle = document.getElementById('exam-title');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const descBox = document.getElementById('description-box');

const submitBtn = document.getElementById('submit-btn'); // NEW: Submit Button
const nextBtn = document.getElementById('next-btn');
const skipBtn = document.getElementById('skip-btn');
const quitBtn = document.getElementById('quit-btn');
const restartBtn = document.getElementById('restart-btn');

const progressText = document.getElementById('progress-text');
const progressBar = document.getElementById('progress-bar');
const liveScoreVal = document.getElementById('live-score-val');
const timerDisplay = document.getElementById('timer-display');

// Analytics Elements
const finalScore = document.getElementById('final-score');
const finalAccuracy = document.getElementById('final-accuracy');
const finalTime = document.getElementById('final-time');
const finalAttempted = document.getElementById('final-attempted');
const finalIncorrect = document.getElementById('final-incorrect');
const finalSkipped = document.getElementById('final-skipped');
const feedbackText = document.getElementById('feedback-text');
const errorLogContainer = document.getElementById('error-log-container');
const wrongLog = document.getElementById('wrong-log');

// --- Application State ---
let isMockMode = true; 
let currentSet = [];
let currentQuestionIndex = 0;
let currentSelection = null; // Tracks the user's selected option before submitting
let score = 0, attempted = 0, incorrect = 0;
let errorLogData = [];

// Timer Variables
let timerInterval;
const TOTAL_TIME = 3600; // 60 minutes
let timeRemaining = TOTAL_TIME;

// --- Data Preparation for Full Mocks ---
const mockSets = [];
const QUESTIONS_PER_SET = 30;
if (typeof quizData !== 'undefined') {
    for (let i = 0; i < quizData.length; i += QUESTIONS_PER_SET) {
        mockSets.push(quizData.slice(i, i + QUESTIONS_PER_SET));
    }
}

// --- Event Listeners ---
document.querySelectorAll('.mock-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const setIndex = parseInt(e.target.dataset.set);
        startSession(mockSets[setIndex], e.target.innerText, true);
    });
});

document.getElementById('start-practice-btn').addEventListener('click', () => {
    const term = document.getElementById('term-selector').value;
    const week = document.getElementById('week-selector').value;
    
    let termData = {};
    if (term === 'jan2025') termData = window.dataJan2025 || {};
    else if (term === 'july2025') termData = window.dataJuly2025 || {};
    else if (term === 'jan2026') termData = window.dataJan2026 || {};
    
    const weekData = termData[week] || [];
    
    if (weekData.length === 0) {
        alert("No data available for this selection yet.");
        return;
    }
    
    startSession(weekData, `${term.toUpperCase()} - Week ${week} Practice`, false);
});

// Navigation
quitBtn.addEventListener('click', showResults);
restartBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    switchScreen(homeScreen);
});

// Submit Answer Logic
submitBtn.addEventListener('click', () => {
    if (currentSelection === null) return; // Do nothing if nothing is selected
    evaluateAnswer();
});

// Next Button Logic
nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentSet.length) {
        loadQuestion();
    } else {
        showResults();
    }
});

// Skip Button Logic
skipBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentSet.length) {
        loadQuestion();
    } else {
        showResults();
    }
});

// --- Core Functions ---
function switchScreen(activeScreen) {
    homeScreen.classList.remove('active');
    quizScreen.classList.remove('active');
    resultScreen.classList.remove('active');
    
    setTimeout(() => {
        homeScreen.classList.add('hidden');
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

function startSession(questionData, title, modeIsMock) {
    isMockMode = modeIsMock;
    currentSet = questionData;
    currentQuestionIndex = 0;
    
    score = 0; attempted = 0; incorrect = 0;
    errorLogData = [];
    liveScoreVal.innerText = score;
    examTitle.innerText = title;
    
    descBox.classList.add('hidden');
    errorLogContainer.classList.add('hidden');
    timerDisplay.classList.remove('warning');
    
    switchScreen(quizScreen);
    
    if (isMockMode) {
        startTimer();
    } else {
        clearInterval(timerInterval);
        timerDisplay.innerText = "Untimed";
    }
    
    loadQuestion();
}

function startTimer() {
    clearInterval(timerInterval);
    timeRemaining = TOTAL_TIME;
    timerDisplay.innerText = formatTime(timeRemaining);
    
    timerInterval = setInterval(() => {
        timeRemaining--;
        timerDisplay.innerText = formatTime(timeRemaining);
        
        if (timeRemaining <= 300) timerDisplay.classList.add('warning');
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            showResults();
        }
    }, 1000);
}

function loadQuestion() {
    // Reset Buttons: Hide Next/Submit, Show Skip
    nextBtn.classList.add('hidden');
    submitBtn.classList.add('hidden');
    submitBtn.disabled = true;
    skipBtn.classList.remove('hidden');
    
    currentSelection = null; // Reset selection state
    descBox.classList.add('hidden');
    optionsContainer.innerHTML = ''; 
    
    const currentQ = currentSet[currentQuestionIndex];
    const questionString = currentQ.question || currentQ.q;
    questionText.innerText = `Q${currentQuestionIndex + 1}. ${questionString}`;
    
    const progressNum = currentQuestionIndex + 1;
    progressText.innerText = `${progressNum} / ${currentSet.length}`;
    progressBar.style.width = `${((progressNum - 1) / currentSet.length) * 100}%`;

    currentQ.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('option-btn');
        button.dataset.index = index;
        button.addEventListener('click', (e) => selectOption(e, index));
        optionsContainer.appendChild(button);
    });
}

function selectOption(e, index) {
    const allButtons = Array.from(optionsContainer.children);
    
    // Remove 'selected' class from all options
    allButtons.forEach(btn => btn.classList.remove('selected'));
    
    // Add 'selected' class to clicked option
    e.target.classList.add('selected');
    currentSelection = index; // Store the user's choice

    // Reveal and enable the Submit button
    submitBtn.classList.remove('hidden');
    submitBtn.disabled = false;
}

function evaluateAnswer() {
    const currentQ = currentSet[currentQuestionIndex];
    const correctIndex = currentQ.correctIndex !== undefined ? currentQ.correctIndex : currentQ.a;
    const allButtons = optionsContainer.children;
    const selectedButton = allButtons[currentSelection];

    attempted++;

    // Remove the selection outline
    selectedButton.classList.remove('selected');

    if (currentSelection === correctIndex) {
        selectedButton.classList.add('correct');
        score++;
        liveScoreVal.innerText = score;
    } else {
        selectedButton.classList.add('incorrect');
        incorrect++;
        allButtons[correctIndex].classList.add('correct'); // Highlight the correct one
        
        // Log to error log if Practice Mode
        if (!isMockMode) {
            errorLogData.push({
                q: currentQ.question || currentQ.q,
                userA: currentQ.options[currentSelection],
                corrA: currentQ.options[correctIndex]
            });
        }
    }

    // Disable all options so they can't be clicked again
    Array.from(allButtons).forEach(btn => btn.disabled = true);

    // Swap buttons: Hide Submit/Skip, Show Next
    submitBtn.classList.add('hidden');
    skipBtn.classList.add('hidden');
    nextBtn.classList.remove('hidden');

    // Show explanation if in Practice mode
    if (!isMockMode && currentQ.description) {
        descBox.innerHTML = `<strong>Explanation:</strong> ${currentQ.description}`;
        descBox.classList.remove('hidden');
    }
}

function showResults() {
    clearInterval(timerInterval);
    switchScreen(resultScreen);
    
    const timeSpentSeconds = TOTAL_TIME - timeRemaining;
    const skipped = currentSet.length - attempted; 
    const accuracy = attempted > 0 ? Math.round((score / attempted) * 100) : 0;

    finalScore.innerText = `${score}/${currentSet.length}`;
    finalAccuracy.innerText = `${accuracy}%`;
    finalTime.innerText = isMockMode ? formatTime(timeSpentSeconds) : "N/A";
    finalAttempted.innerText = attempted;
    finalIncorrect.innerText = incorrect;
    finalSkipped.innerText = skipped;
    
    if (!isMockMode && errorLogData.length > 0) {
        errorLogContainer.classList.remove('hidden');
        wrongLog.innerHTML = errorLogData.map(log => `
            <div class="log-item">
                <strong>${log.q}</strong>
                <div class="user-ans">❌ You chose: ${log.userA}</div>
                <div class="corr-ans">✅ Correct: ${log.corrA}</div>
            </div>
        `).join('');
    } else {
        errorLogContainer.classList.add('hidden');
    }
    
    if (isMockMode && timeRemaining <= 0) {
        feedbackText.innerText = "Time's up! Here is your final report.";
    } else if (score === currentSet.length) {
        feedbackText.innerText = "Flawless! Perfect score.";
    } else if (accuracy >= 80) {
        feedbackText.innerText = "Excellent performance. You are well prepared.";
    } else {
        feedbackText.innerText = "Good effort. Review your incorrect answers and try again.";
    }
}