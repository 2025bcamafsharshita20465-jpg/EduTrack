let timeLeft = 60;
let timer;
let currentQuestions = [];

// =========================
// LOAD PAGE
// =========================
document.addEventListener("DOMContentLoaded", function () {
    currentQuestions = generateQuestions();
    loadTest();
    startTimer();
    loadHistory();
});


// =========================
// GENERATE QUESTIONS FROM TASKS
// =========================
function generateQuestions() {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    let questions = [];

    // fallback if no tasks
    if (tasks.length === 0) {
        questions = [
            {
                q: "What is 2 + 2?",
                options: ["3", "4", "5"],
                answer: "4"
            },
            {
                q: "Water formula?",
                options: ["CO2", "H2O", "O2"],
                answer: "H2O"
            }
        ];
    } else {
        tasks.slice(0, 5).forEach(task => {

            questions.push({
                q: "What did you study in: " + task.text + "?",
                options: ["Revised", "Skipped", "Practiced"],
                answer: "Revised"
            });

        });
    }

    return questions;
}


// =========================
// LOAD TEST
// =========================
function loadTest() {

    let box = document.getElementById("quizBox");
    box.innerHTML = "";

    currentQuestions.forEach((q, index) => {

        let div = document.createElement("div");

        div.innerHTML = `<p>${q.q}</p>`;

        q.options.forEach(opt => {
            div.innerHTML += `
                <label>
                    <input type="radio" name="q${index}" value="${opt}">
                    ${opt}
                </label><br>
            `;
        });

        box.appendChild(div);
    });
}


// =========================
// SUBMIT TEST
// =========================
function submitTest() {

    clearInterval(timer);

    let score = 0;

    currentQuestions.forEach((q, index) => {

        let selected = document.querySelector(`input[name="q${index}"]:checked`);

        if (selected && selected.value === q.answer) {
            score++;
        }
    });

    document.getElementById("score").innerText =
        "Your Score: " + score + " / " + currentQuestions.length;

    // SAVE HISTORY
    let history = JSON.parse(localStorage.getItem("testHistory")) || [];

    history.push({
        score: score,
        total: currentQuestions.length,
        date: new Date().toLocaleDateString()
    });

    localStorage.setItem("testHistory", JSON.stringify(history));

    loadHistory();
}


// =========================
// TIMER
// =========================
function startTimer() {

    timer = setInterval(() => {

        timeLeft--;
        document.getElementById("timer").innerText = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timer);
            submitTest();
        }

    }, 1000);
}


// =========================
// LOAD HISTORY
// =========================
function loadHistory() {

    let history = JSON.parse(localStorage.getItem("testHistory")) || [];

    let list = document.getElementById("historyList");
    list.innerHTML = "";

    history.forEach(item => {

        let li = document.createElement("li");

        li.innerText = `${item.date} → ${item.score}/${item.total}`;

        list.appendChild(li);
    });
}