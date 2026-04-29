document.addEventListener("DOMContentLoaded", function () {

    let addBtn = document.getElementById("addBtn");
    let clearBtn = document.getElementById("clearBtn");
    let taskList = document.getElementById("taskList");
    let input = document.getElementById("taskInput");
    let dateInput = document.getElementById("taskDate");

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    function renderTasks() {

        taskList.innerHTML = "";

        tasks.forEach((task, index) => {

            let li = document.createElement("li");

            let span = document.createElement("span");
            span.innerText = task.text + " (" + task.date + ")";

            if (task.done) {
                span.style.textDecoration = "line-through";
            }

            // ✔ DONE BUTTON
            let doneBtn = document.createElement("button");
            doneBtn.innerText = "✔";

            doneBtn.onclick = function () {
                tasks[index].done = !tasks[index].done;
                saveTasks();
                renderTasks();
            };

            // ❌ DELETE BUTTON
            let delBtn = document.createElement("button");
            delBtn.innerText = "❌";

            delBtn.onclick = function () {
                tasks.splice(index, 1);
                saveTasks();
                renderTasks();
            };

            // 📅 EDIT DATE
            let editBtn = document.createElement("button");
            editBtn.innerText = "📅";

            editBtn.onclick = function () {
                let newDate = prompt("Enter new date (YYYY-MM-DD):", task.date);
                if (newDate) {
                    tasks[index].date = newDate;
                    saveTasks();
                    renderTasks();
                }
            };

            li.appendChild(span);
            li.appendChild(doneBtn);
            li.appendChild(delBtn);
            li.appendChild(editBtn);

            taskList.appendChild(li);
        });
    }

    // ➕ ADD TASK
    addBtn.onclick = function () {

        let taskText = input.value.trim();
        let taskDate = dateInput.value;

        if (taskText === "") {
            alert("Enter a task");
            return;
        }

        if (!taskDate) {
            taskDate = new Date().toISOString().split("T")[0];
        }

        tasks.push({
            text: taskText,
            done: false,
            date: taskDate
        });

        saveTasks();
        renderTasks();

        input.value = "";
        dateInput.value = "";
    };

    // 🗑 CLEAR ALL
    clearBtn.onclick = function () {
        tasks = [];
        saveTasks();
        renderTasks();
    };

    renderTasks();
});


// 🔍 SEARCH FUNCTION
function searchTasks() {

    let input = document.getElementById("searchInput").value.toLowerCase();
    let listItems = document.querySelectorAll("#taskList li");

    listItems.forEach(item => {
        let text = item.textContent.toLowerCase();

        item.style.display = text.includes(input) ? "block" : "none";
    });
}


// 🤖 AI CHAT SYSTEM
let step = 0;
let userData = {};

function openAIChat() {
    document.getElementById("aiChatBox").style.display = "block";
    addMessage("🤖 AI: Hello! Let's create your study plan.");
    askQuestion();
}

function closeAI() {
    document.getElementById("aiChatBox").style.display = "none";
}

function addMessage(msg) {
    let chat = document.getElementById("chatMessages");
    chat.innerHTML += "<p>" + msg + "</p>";
}

function askQuestion() {

    let questions = [
        "How many hours do you study daily?",
        "Which subjects do you want to focus on? (comma separated)",
        "What is your goal? (Exam / Skills / Revision)"
    ];

    if (step < questions.length) {
        addMessage("AI: " + questions[step]);
    } else {
        generateAIPlan();
    }
}

function sendMessage() {

    let input = document.getElementById("userInput").value;

    if (input === "") return;

    addMessage("You: " + input);

    userData["q" + step] = input;

    document.getElementById("userInput").value = "";

    step++;

    askQuestion();
}


// 🤖 GENERATE PLAN (FIXED)
function generateAIPlan() {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    let hours = userData.q0;
    let subjects = userData.q1.split(",");
    let goal = userData.q2.toLowerCase();

    let today = new Date().toISOString().split("T")[0];

    subjects.forEach(sub => {

        let cleanSub = sub.trim();
        let taskText = "";

        if (goal.includes("exam")) {
            taskText = "Revise " + cleanSub;
        } else if (goal.includes("skill")) {
            taskText = "Practice " + cleanSub;
        } else {
            taskText = "Study " + cleanSub;
        }

        tasks.push({
            text: taskText + " (" + hours + " hrs)",
            done: false,
            date: today
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));

    addMessage("✅ AI: Plan created and saved!");

    location.reload(); // refresh planner
}