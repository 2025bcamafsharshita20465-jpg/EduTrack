// =========================
// LOAD WHEN PAGE STARTS
// =========================
document.addEventListener("DOMContentLoaded", function () {

    loadTheme();     // apply saved dark mode
    loadFooter();    // load footer on all pages

});


// =========================
// 🌙 DARK MODE
// =========================
function toggleTheme() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}

function loadTheme() {

    let savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark");
    }

}


// =========================
// 🧭 NAVIGATION (WORKS EVERYWHERE)
// =========================

function goToLogin() {
    if (window.location.pathname.includes("pages")) {
        window.location.href = "../login.html";
    } else {
        window.location.href = "login.html";
    }
}

function goToHome() {
    if (window.location.pathname.includes("pages")) {
        window.location.href = "../index.html";
    } else {
        window.location.href = "index.html";
    }
}

function goToPlanner() {
    if (window.location.pathname.includes("pages")) {
        window.location.href = "planner.html";
    } else {
        window.location.href = "pages/planner.html";
    }
}

function goToProgress() {
    if (window.location.pathname.includes("pages")) {
        window.location.href = "progress.html";
    } else {
        window.location.href = "pages/progress.html";
    }
}

function goToResources() {
    if (window.location.pathname.includes("pages")) {
        window.location.href = "resources.html";
    } else {
        window.location.href = "pages/resources.html";
    }
}


// =========================
// 📄 FOOTER LOADER
// =========================
function loadFooter() {

    let footerContainer = document.getElementById("footer");
    if (!footerContainer) return;

    let path = window.location.pathname;

    let footerPath = path.includes("pages")
        ? "../components/footer.html"
        : "components/footer.html";

    fetch(footerPath)
        .then(res => res.text())
        .then(data => {
            footerContainer.innerHTML = data;
        })
        .catch(err => {
            console.log("Footer load error:", err);
        });
}


// =========================
// 🔐 LOGOUT FUNCTION
// =========================
function logout() {

    localStorage.removeItem("user");

    if (window.location.pathname.includes("pages")) {
        // from pages folder
        window.location.href = "../login.html";
    } else {
        // from main folder
        window.location.href = "login.html";
    }
}

function goToTimetable() {
    if (window.location.pathname.includes("pages")) {
        window.location.href = "timetable.html";
    } else {
        window.location.href = "pages/timetable.html";
    }
}

function goToTest() {
    if (window.location.pathname.includes("pages")) {
        window.location.href = "dailytest.html";
    } else {
        window.location.href = "pages/dailytest.html";
    }
}