// For future features (like dynamic resources)
// Currently no JS needed

// 🔍 SEARCH
function searchResources() {

    let input = document.getElementById("resourceSearch").value.toLowerCase();
    let items = document.querySelectorAll(".resource");

    items.forEach(item => {
        let text = item.innerText.toLowerCase();

        item.style.display = text.includes(input) ? "block" : "none";
    });
}


// 📂 FILTER
function filterResources() {

    let selected = document.getElementById("categoryFilter").value;
    let items = document.querySelectorAll(".resource");

    items.forEach(item => {

        let category = item.getAttribute("data-category");

        if (selected === "all" || category === selected) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }

    });
}


// ⭐ SAVE RESOURCE
function saveResource(name) {

    let saved = JSON.parse(localStorage.getItem("savedResources")) || [];

    saved.push(name);

    localStorage.setItem("savedResources", JSON.stringify(saved));

    alert("Saved!");
}