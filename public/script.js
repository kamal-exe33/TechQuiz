const startTriggers = document.querySelectorAll(".start-trigger");
const topicCards = document.querySelectorAll(".topic-card");

const quizModal = document.getElementById("quizModal");
const closeModal = document.getElementById("closeModal");

const setupScreen = document.getElementById("setupScreen");
const quizSetupForm = document.getElementById("quizSetupForm");
const activeQuiz = document.getElementById("activeQuiz");

const playerName = document.getElementById("playerName");
const category = document.getElementById("category");

const questionText = document.getElementById("questionText");
const answerList = document.getElementById("answerList");

const questionCounter = document.getElementById("questionCounter");
const quizProgressBar = document.getElementById("quizProgressBar");

const timerPill = document.getElementById("timerPill");
const timerValue = document.getElementById("timerValue");

const quizCategoryLabel = document.getElementById("quizCategoryLabel");
const feedbackText = document.getElementById("feedbackText");

const nextQuestionButton = document.getElementById("nextQuestion");
const previousQuestionButton = document.getElementById("previousQuestion");

const modalResult = document.getElementById("resultScreen");

const resultGreeting = document.getElementById("resultGreeting");
const resultSubtitle = document.getElementById("resultSubtitle");

const finalScore = document.getElementById("finalScore");
const finalPercentage = document.getElementById("finalPercentage");
const finalCorrect = document.getElementById("finalCorrect");
const finalWrong = document.getElementById("finalWrong");
const finalBest = document.getElementById("finalBest");

const retryQuiz = document.getElementById("retryQuiz");
const backToSite = document.getElementById("backToSite");

const historyToggle = document.getElementById("historyToggle");
const historyList = document.getElementById("historyList");
const historyCount = document.getElementById("historyCount");

const mobileMenu = document.querySelector(".mobile-menu");
const mainNav = document.querySelector(".main-nav");

let quizQuestions = [];
let questionStates = [];

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 30;

let timer;
let autoNextTimer;

let answered = false;
let currentName = "";
let submittingQuiz = false;
let quizSessionId = null;

document.getElementById("currentYear").innerText =
    new Date().getFullYear();


// OPEN QUIZ MODAL
function openQuizModal() {
    clearInterval(timer);
    clearTimeout(autoNextTimer);

    quizModal.classList.add("open");
    quizModal.setAttribute("aria-hidden", "false");

    document.body.classList.add("modal-open");

    setupScreen.hidden = false;
    activeQuiz.hidden = true;
    modalResult.hidden = true;
}


// CLOSE QUIZ MODAL
function closeQuizModal() {
    clearInterval(timer);
    clearTimeout(autoNextTimer);

    quizModal.classList.remove("open");
    quizModal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("modal-open");

    setupScreen.hidden = false;
    activeQuiz.hidden = true;
    modalResult.hidden = true;
}


// AUTH CHECK BEFORE STARTING QUIZ
async function openQuizAfterLogin(selectedCategory) {
    try {
        const response = await fetch("/api/auth/me", {
            credentials: "same-origin"
        });

        if (!response.ok) {
            window.location.href = "account.html";
            return;
        }

        category.value = selectedCategory;
        openQuizModal();
        playerName.focus();

    } catch (error) {
        window.location.href = "account.html";
    }
}


// START BUTTONS
startTriggers.forEach(button => {
    button.addEventListener("click", () => {
        openQuizAfterLogin("all");
    });
});


// CATEGORY CARDS
topicCards.forEach(button => {
    button.addEventListener("click", () => {
        openQuizAfterLogin(button.dataset.category);
    });
});

closeModal.addEventListener("click", closeQuizModal);
backToSite.addEventListener("click", closeQuizModal);

quizModal.addEventListener("click", event => {
    if (event.target === quizModal) {
        closeQuizModal();
    }
});

document.addEventListener("keydown", event => {
    if (
        event.key === "Escape" &&
        quizModal.classList.contains("open")
    ) {
        closeQuizModal();
    }
});


// QUIZ SETUP
quizSetupForm.addEventListener("submit", event => {
    event.preventDefault();

    currentName = playerName.value.trim();

    if (!currentName) {
        playerName.focus();
        return;
    }

    startQuiz();
});


// FETCH QUESTIONS FROM BACKEND
async function startQuiz() {
    clearInterval(timer);
    clearTimeout(autoNextTimer);

    currentQuestionIndex = 0;
    score = 0;
    timeLeft = 30;
    answered = false;
    submittingQuiz = false;

    questionStates = [];

    const selectedCategory = category.value;

    const submitButton = quizSetupForm.querySelector(
        "button[type='submit']"
    );

    submitButton.disabled = true;
    feedbackText.innerText = "Loading questions...";

    try {
        const response = await fetch(
            `/api/quiz/questions?category=${encodeURIComponent(selectedCategory)}`,
            {
                method: "GET",
                credentials: "same-origin"
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Unable to load questions."
            );
        }

        quizSessionId = data.sessionId;

        if (!quizSessionId) {
            throw new Error("Quiz session could not be created. Please try again.");
        }

        quizQuestions = data.questions.sort(
            () => Math.random() - 0.5
        );

        if (!quizQuestions.length) {
            throw new Error("No questions available.");
        }

        questionStates = new Array(quizQuestions.length).fill(null);

        setupScreen.hidden = true;
        modalResult.hidden = true;
        activeQuiz.hidden = false;

        quizCategoryLabel.innerText = getCategoryName();

        showQuestion();

    } catch (error) {
        feedbackText.innerText = error.message;
        alert(error.message);

    } finally {
        submitButton.disabled = false;
    }
}


// CATEGORY NAME
function getCategoryName() {
    return category.options[category.selectedIndex]
        .text.split(" · ")[0];
}


// SHOW QUESTION
function showQuestion() {
    clearInterval(timer);
    clearTimeout(autoNextTimer);

    const question = quizQuestions[currentQuestionIndex];

    let state = questionStates[currentQuestionIndex];

    if (!state) {
        state = {
            answers: [...question.answers].sort(
                () => Math.random() - 0.5
            ),

            selectedAnswerId: null,
            correctAnswerId: null,
            isCorrect: false,

            answered: false,
            timeExpired: false,
            timeLeft: 30
        };

        questionStates[currentQuestionIndex] = state;
    }

    answered = state.answered;
    timeLeft = state.timeLeft;

    questionText.innerText = question.question;

    questionCounter.innerText =
        `QUESTION ${String(currentQuestionIndex + 1).padStart(2, "0")} / ${String(quizQuestions.length).padStart(2, "0")}`;

    quizProgressBar.style.width =
        `${((currentQuestionIndex + 1) / quizQuestions.length) * 100}%`;

    previousQuestionButton.disabled =
        currentQuestionIndex === 0;

    answerList.innerHTML = "";

    state.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        const letter = document.createElement("span");
        const text = document.createElement("span");
        const mark = document.createElement("span");

        button.type = "button";
        button.className = "answer-option";

        button.dataset.answerId = answer.answerId;

        letter.innerText = String.fromCharCode(65 + index);
        text.innerText = answer.text;

        mark.className = "answer-mark";

        button.append(letter, text, mark);

        if (state.answered) {
            button.disabled = true;

            if (answer.answerId === state.correctAnswerId) {
                button.classList.add("correct");
                mark.innerText = "✓";
            }

            if (
                state.selectedAnswerId !== null &&
                answer.answerId === state.selectedAnswerId &&
                !state.isCorrect
            ) {
                button.classList.add("wrong");
                mark.innerText = "×";
            }

        } else {
            button.addEventListener("click", () => {
                selectAnswer(button);
            });
        }

        answerList.appendChild(button);
    });

    timerValue.innerText = timeLeft;

    timerPill.classList.toggle(
        "timer-warning",
        timeLeft <= 10
    );

    nextQuestionButton.innerHTML =
        currentQuestionIndex === quizQuestions.length - 1
            ? "See results <span>↗</span>"
            : "Next question <span>→</span>";

    nextQuestionButton.disabled = !state.answered;

    if (state.answered) {
        if (state.timeExpired) {
            const correctAnswer = state.answers.find(
                answer => answer.answerId === state.correctAnswerId
            );

            feedbackText.innerText = correctAnswer
                ? `Time is up! Correct answer: ${correctAnswer.text}`
                : "Time is up. This question will count as unanswered.";

        } else if (state.isCorrect) {
            feedbackText.innerText =
                "Correct answer. Nice work!";

        } else {
            feedbackText.innerText =
                "Not quite. Try to understand the concept and continue.";
        }

        return;
    }

    feedbackText.innerText = "Select the best answer.";

    startTimer();
}


// TIMER
function startTimer() {
    updateTimer();

    timer = setInterval(() => {
        timeLeft--;

        questionStates[currentQuestionIndex].timeLeft =
            timeLeft;

        updateTimer();

        if (timeLeft <= 0) {
            clearInterval(timer);

            handleTimeExpiry();
        }

    }, 1000);
}


function updateTimer() {
    timerValue.innerText = timeLeft;

    timerPill.classList.toggle(
        "timer-warning",
        timeLeft <= 10
    );
}


// TIMER EXPIRY
async function handleTimeExpiry() {
    if (answered) return;

    answered = true;

    const state = questionStates[currentQuestionIndex];
    const question = quizQuestions[currentQuestionIndex];

    state.answered = true;
    state.timeExpired = true;
    state.timeLeft = 0;
    state.selectedAnswerId = null;

    answerList.querySelectorAll(".answer-option").forEach(button => {
        button.disabled = true;
    });

    feedbackText.innerText = "Time is up. Checking the correct answer...";

    try {
        const response = await fetch("/api/quiz/answer", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            credentials: "same-origin",

            body: JSON.stringify({
                sessionId: quizSessionId,
                category: category.value,
                questionId: question.questionId,
                answerId: null
            })
        });

        const data = await response.json();

        if (response.status === 401) {
            alert("Please log in to continue.");
            window.location.href = "account.html";
            return;
        }

        if (!response.ok) {
            throw new Error(data.message || "Answer verification failed.");
        }

        state.correctAnswerId = data.correctAnswerId;

    } catch (error) {
        console.error("Timer answer verification:", error);

        feedbackText.innerText =
            "Time is up. This question will count as unanswered.";
    }

    showQuestion();

    autoNextTimer = setTimeout(() => {
    moveToNextQuestion();
    }, 3000);
}    


// SELECT ANSWER
async function selectAnswer(selectedOption) {
    if (answered) return;

    clearInterval(timer);
    clearTimeout(autoNextTimer);

    const question = quizQuestions[currentQuestionIndex];
    const state = questionStates[currentQuestionIndex];

    const selectedAnswerId = Number(
        selectedOption.dataset.answerId
    );

    answerList.querySelectorAll(".answer-option").forEach(button => {
        button.disabled = true;
    });

    feedbackText.innerText = "Checking answer...";

    try {
        const response = await fetch("/api/quiz/answer", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            credentials: "same-origin",

            body: JSON.stringify({
                sessionId: quizSessionId,
                category: category.value,
                questionId: question.questionId,
                answerId: selectedAnswerId
            })
        });

        const data = await response.json();

        if (response.status === 401) {
            alert("Please log in to continue.");
            window.location.href = "account.html";
            return;
        }

        if (!response.ok) {
            throw new Error(
                data.message || "Unable to verify answer."
            );
        }

        state.selectedAnswerId = selectedAnswerId;
        state.correctAnswerId = data.correctAnswerId;
        state.isCorrect = data.isCorrect;

        state.answered = true;
        state.timeExpired = false;
        state.timeLeft = timeLeft;

        answered = true;

        score = questionStates.filter(
            item => item?.isCorrect === true
        ).length;

        revealAnswers(selectedOption);

    } catch (error) {
        console.error("Answer selection error:", error);

        feedbackText.innerText = error.message;

        answerList.querySelectorAll(".answer-option").forEach(button => {
            button.disabled = false;
        });

        startTimer();
    }
}


// SHOW ANSWER FEEDBACK
function revealAnswers(selectedOption) {
    const state = questionStates[currentQuestionIndex];

    const options = answerList.querySelectorAll(".answer-option");

    options.forEach(option => {
        option.disabled = true;

        const answerId = Number(option.dataset.answerId);
        const mark = option.querySelector(".answer-mark");

        if (answerId === state.correctAnswerId) {
            option.classList.add("correct");
            mark.innerText = "✓";
        }

        if (
            state.selectedAnswerId !== null &&
            answerId === state.selectedAnswerId &&
            !state.isCorrect
        ) {
            option.classList.add("wrong");
            mark.innerText = "×";
        }
    });

    if (state.isCorrect) {
        feedbackText.innerText =
            "Correct answer. Nice work!";

    } else {
        feedbackText.innerText =
            "Not quite. Try to understand the concept and continue.";
    }

    nextQuestionButton.disabled = false;
}

// NEXT QUESTION
function moveToNextQuestion() {
    clearInterval(timer);
    clearTimeout(autoNextTimer);

    if (currentQuestionIndex < quizQuestions.length - 1) {
        currentQuestionIndex++;
        showQuestion();

    } else {
        showResult();
    }
}


nextQuestionButton.addEventListener("click", () => {
    if (!answered) return;

    clearTimeout(autoNextTimer);

    moveToNextQuestion();
});


// PREVIOUS QUESTION
previousQuestionButton.addEventListener("click", () => {
    if (currentQuestionIndex === 0) return;

    clearInterval(timer);
    clearTimeout(autoNextTimer);

    if (!answered) {
        questionStates[currentQuestionIndex].timeLeft =
            timeLeft;
    }

    currentQuestionIndex--;

    showQuestion();
});


// SUBMIT QUIZ
async function showResult() {
    if (submittingQuiz) return;

    submittingQuiz = true;

    clearInterval(timer);
    clearTimeout(autoNextTimer);

    nextQuestionButton.disabled = true;

    feedbackText.innerText = "Saving your result...";

    try {
        const submittedAnswers = quizQuestions.map(
            (question, index) => ({
                questionId: question.questionId,

                answerId:
                    questionStates[index]?.selectedAnswerId ?? null
            })
        );

        const response = await fetch("/api/quiz/submit", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            credentials: "same-origin",

            body: JSON.stringify({
                sessionId: quizSessionId,
                category: category.value,
                answers: submittedAnswers
            })
        });

        const data = await response.json();

        if (response.status === 401) {
            alert("Please log in to save your quiz result.");
            window.location.href = "account.html";
            return;
        }

        if (!response.ok) {
            throw new Error(
                data.message || "Unable to save quiz result."
            );
        }

        score = data.result.score;

        const total = data.result.total;
        const percentage = data.result.percentage;
        const wrong = total - score;

        const key = `techQuizBest_${category.value}`;

        const oldBest = Number(
            localStorage.getItem(key) || 0
        );

        const best = Math.max(oldBest, score);

        localStorage.setItem(key, best);

        resultGreeting.innerText =
            `Well done, ${currentName}!`;

        resultSubtitle.innerText =
            `You completed the ${getCategoryName()} quiz. Keep practicing to improve your score.`;

        finalScore.innerText = `${score}/${total}`;

        finalPercentage.innerText =
            `${percentage}% accuracy`;

        finalCorrect.innerText = score;
        finalWrong.innerText = wrong;

        finalBest.innerText = `${best}/${total}`;

        activeQuiz.hidden = true;
        modalResult.hidden = false;
        renderAnswerReview();

        saveHistory({
            name: currentName,
            category: getCategoryName(),
            score,
            total,
            percentage,
            date: new Date().toLocaleDateString()
        });

    } catch (error) {
        console.error("Quiz submission error:", error);

        alert(error.message);

        nextQuestionButton.disabled = false;

        feedbackText.innerText =
            "Result could not be saved. Please try again.";

        submittingQuiz = false;
    }
}
// REVIEW ANSWERS
function renderAnswerReview() {
    let reviewButton = document.getElementById("reviewAnswersButton");
    let reviewPanel = document.getElementById("answerReviewPanel");

    if (!reviewButton) {
        reviewButton = document.createElement("button");
        reviewButton.id = "reviewAnswersButton";
        reviewButton.type = "button";
        reviewButton.className = "button button-light";
        reviewButton.textContent = "Review Answers ↓";

        const actions = modalResult.querySelector(".modal-result-actions");
        actions.after(reviewButton);

        reviewPanel = document.createElement("div");
        reviewPanel.id = "answerReviewPanel";
        reviewPanel.className = "answer-review-panel";
        reviewPanel.hidden = true;

        reviewButton.after(reviewPanel);

        reviewButton.addEventListener("click", () => {
            reviewPanel.hidden = !reviewPanel.hidden;
            reviewButton.textContent = reviewPanel.hidden
                ? "Review Answers ↓"
                : "Hide Answer Review ↑";
        });
    }

    reviewPanel.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = "Your Answer Review";
    reviewPanel.appendChild(heading);

    quizQuestions.forEach((question, index) => {
        const state = questionStates[index];

        const card = document.createElement("article");
        card.className = "answer-review-card";

        const title = document.createElement("h4");
        title.textContent = `Q${index + 1}. ${question.question}`;
        card.appendChild(title);

        const selected = state?.answers?.find(
            answer => answer.answerId === state.selectedAnswerId
        );

        const correct = state?.answers?.find(
            answer => answer.answerId === state.correctAnswerId
        );

        const yourAnswer = document.createElement("p");
        yourAnswer.className = "review-your-answer";
        yourAnswer.textContent = `Your answer: ${selected?.text || "Not answered (Time expired)"}`;
        card.appendChild(yourAnswer);

        const correctAnswer = document.createElement("p");
        correctAnswer.className = "review-correct-answer";
        correctAnswer.textContent = `Correct answer: ${correct?.text || "Unavailable"}`;
        card.appendChild(correctAnswer);

        const status = document.createElement("span");

        if (state?.isCorrect) {
            status.className = "review-status correct-status";
            status.textContent = "✓ Correct";
        } else {
            status.className = "review-status wrong-status";
            status.textContent = state?.timeExpired
                ? "Time expired"
                : "✕ Incorrect";
        }

        card.appendChild(status);
        reviewPanel.appendChild(card);
    });
}

// SAVE LOCAL HISTORY
function saveHistory(attempt) {
    const history = JSON.parse(
        localStorage.getItem("techQuizHistory") || "[]"
    );

    history.unshift(attempt);

    localStorage.setItem(
        "techQuizHistory",
        JSON.stringify(history.slice(0, 3))
    );

    loadHistory();
}


// LOAD LOCAL HISTORY
function loadHistory() {
    const history = JSON.parse(
        localStorage.getItem("techQuizHistory") || "[]"
    );

    historyList.innerHTML = "";

    historyCount.innerText =
        `${history.length} / 3`;

    if (history.length === 0) {
        const empty = document.createElement("div");
        const icon = document.createElement("span");
        const title = document.createElement("b");
        const description = document.createElement("small");

        empty.className = "history-empty";

        icon.innerText = "↗";

        title.innerText =
            "Your next attempt starts here.";

        description.innerText =
            "Complete a quiz to build your recent history.";

        empty.append(icon, title, description);

        historyList.appendChild(empty);

        return;
    }

    history.forEach(item => {
        const row = document.createElement("div");
        const details = document.createElement("div");

        const categoryName = document.createElement("b");
        const info = document.createElement("small");

        const result = document.createElement("div");
        const resultScore = document.createElement("strong");
        const resultPercent = document.createElement("small");

        row.className = "history-row";
        result.className = "history-row-score";

        categoryName.innerText = item.category;

        info.innerText =
            `${item.name} · ${item.date || "Previous attempt"} · ${item.percentage}%`;

        resultScore.innerText =
            `${item.score}/${item.total}`;

        resultPercent.innerText =
            `${item.percentage}%`;

        details.append(categoryName, info);

        result.append(resultScore, resultPercent);

        row.append(details, result);

        historyList.appendChild(row);
    });
}


// HISTORY TOGGLE
historyToggle.addEventListener("click", () => {
    const expanded = historyList.hidden;

    historyList.hidden = !expanded;

    historyToggle.setAttribute(
        "aria-expanded",
        String(expanded)
    );

    historyToggle.childNodes[0].textContent =
        expanded
            ? "Hide recent attempts "
            : "View recent attempts ";
});


// RETRY QUIZ
retryQuiz.addEventListener("click", () => {
    clearInterval(timer);
    clearTimeout(autoNextTimer);

    submittingQuiz = false;

    setupScreen.hidden = false;
    activeQuiz.hidden = true;
    modalResult.hidden = true;

    playerName.value = currentName;
    playerName.focus();
});


// MOBILE MENU
mobileMenu.addEventListener("click", () => {
    const expanded =
        mobileMenu.getAttribute("aria-expanded") === "true";

    mobileMenu.setAttribute(
        "aria-expanded",
        String(!expanded)
    );

    mainNav.classList.toggle("mobile-open", !expanded);
});


mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        mainNav.classList.remove("mobile-open");

        mobileMenu.setAttribute(
            "aria-expanded",
            "false"
        );
    });
});


// LOAD HISTORY
historyList.hidden = true;

loadHistory();


// HEADER AUTHENTICATION
const headerLoginLink =
    document.getElementById("headerLoginLink");

const headerUser =
    document.getElementById("headerUser");

const headerUserName =
    document.getElementById("headerUserName");

const headerLogout =
    document.getElementById("headerLogout");


// LOAD DASHBOARD DATA
async function loadDashboardData() {
    try {
        const response = await fetch(
            "/api/quiz/dashboard",
            {
                method: "GET",
                credentials: "same-origin"
            }
        );

        if (!response.ok) {
            throw new Error("Unable to load dashboard data.");
        }

        const data = await response.json();

        const totalAttempts =
            document.getElementById("totalAttempts");

        const averagePercentage =
            document.getElementById("averagePercentage");

        const totalCorrect =
            document.getElementById("totalCorrect");

        const totalQuestions =
            document.getElementById("totalQuestions");

        if (totalAttempts) {
            totalAttempts.textContent =
                data.stats.totalAttempts;
        }

        if (averagePercentage) {
            averagePercentage.textContent =
                `${data.stats.averagePercentage}%`;
        }

        if (totalCorrect) {
            totalCorrect.textContent =
                data.stats.totalCorrect;
        }

        if (totalQuestions) {
            totalQuestions.textContent =
                data.stats.totalQuestions;
        }

    } catch (error) {
        console.error("Dashboard loading error:", error);
    }
}


// LOAD LOGGED-IN USER
async function loadLoggedInUser() {
    try {
        const response = await fetch(
            "/api/auth/me",
            {
                method: "GET",
                credentials: "same-origin"
            }
        );

        if (!response.ok) {
            headerLoginLink.hidden = false;
            headerUser.hidden = true;

            return;
        }

        const data = await response.json();

        if (!data.user) {
            throw new Error("User details not found.");
        }

        window.techQuizUser = data.user;

        await loadDashboardData();

        headerUserName.textContent =
            data.user.name;

        headerLoginLink.hidden = true;
        headerUser.hidden = false;

        if (playerName && !playerName.value.trim()) {
            playerName.value = data.user.name;
        }

    } catch (error) {
        console.error(
            "User session error:",
            error.message
        );

        headerLoginLink.hidden = false;
        headerUser.hidden = true;
    }
}


// LOGOUT
headerLogout.addEventListener("click", async () => {
    headerLogout.disabled = true;

    headerLogout.textContent = "Logging out...";

    try {
        const response = await fetch(
            "/api/auth/logout",
            {
                method: "POST",
                credentials: "same-origin"
            }
        );

        if (!response.ok) {
            throw new Error("Logout failed.");
        }

        window.location.reload();

    } catch (error) {
        alert(error.message);

        headerLogout.disabled = false;
        headerLogout.textContent = "Logout";
    }
});


loadLoggedInUser();
