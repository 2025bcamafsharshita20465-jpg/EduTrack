function startTest(name, link) {

    // SAVE HISTORY
    let history = JSON.parse(localStorage.getItem("testHistory")) || [];

    history.push({
        name: name,
        date: new Date().toLocaleDateString()
    });

    localStorage.setItem("testHistory", JSON.stringify(history));

    // OPEN TEST
    window.open(link, "_blank");
}


// LOAD HISTORY
function loadTestHistory() {

    let history = JSON.parse(localStorage.getItem("testHistory")) || [];

    let list = document.getElementById("testHistoryList");

    if (!list) return;

    list.innerHTML = "";

    history.forEach(item => {

        let li = document.createElement("li");

        li.innerText = `${item.date} → ${item.name}`;

        list.appendChild(li);
    });
}


// LOAD ON PAGE START
document.addEventListener("DOMContentLoaded", loadTestHistory);

function clearHistory() {
    localStorage.removeItem("testHistory");
    loadTestHistory();
}