document.addEventListener("DOMContentLoaded", function () {
    loadCalendar();
});

function loadCalendar() {

    let calendar = document.getElementById("calendar");
    calendar.innerHTML = "";

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    // get unique dates from tasks
    let dates = [...new Set(tasks.map(task => task.date))];

    if (dates.length === 0) {
        calendar.innerHTML = "<p>No tasks available</p>";
        return;
    }

    dates.forEach(dateStr => {

        let box = document.createElement("div");
        box.classList.add("calendar-day");

        box.innerText = dateStr;

        box.onclick = function () {
            showTasks(dateStr);
        };

        let today = new Date().toISOString().split("T")[0];

        if (dateStr === today) {
            box.classList.add("today");
        }

        calendar.appendChild(box);
    });
}

function showTasks(selectedDate) {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    let list = document.getElementById("timetableList");
    list.innerHTML = "";

    let filtered = tasks.filter(task => task.date === selectedDate);

    if (filtered.length === 0) {
        list.innerHTML = "<li>No tasks for this date</li>";
        return;
    }

    filtered.forEach(task => {

        let li = document.createElement("li");
        li.textContent = task.text;

        list.appendChild(li);
    });
}