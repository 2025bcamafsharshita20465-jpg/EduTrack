document.addEventListener("DOMContentLoaded", function () {
    loadProgress();
});

function loadProgress() {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    let total = tasks.length;
    let completed = tasks.filter(task => task.done).length;
    let pending = total - completed;

    let percent = total === 0 ? 0 : Math.round((completed / total) * 100);

    // DISPLAY COUNTS
    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("pendingTasks").textContent = pending;

    // PROGRESS %
    document.getElementById("progressPercent").textContent = percent + "%";
    document.getElementById("progressFill").style.width = percent + "%";

    // 🎯 BADGE (FIXED)
    let badge = "";

    if (percent === 0) {
        badge = "😴 Not Started";
    } else if (percent < 50) {
        badge = "📘 Beginner";
    } else if (percent < 100) {
        badge = "🔥 Intermediate";
    } else {
        badge = "🏆 Completed";
    }

    document.getElementById("statusBadge").textContent = badge;

    // 🎯 MESSAGE
    let message = "";

    if (percent === 0) {
        message = "Start your journey 🚀";
    } else if (percent < 50) {
        message = "Keep going 💪";
    } else if (percent < 100) {
        message = "Almost there 🔥";
    } else {
        message = "Excellent work 🎉";
    }

    document.getElementById("progressMessage").textContent = message;
}