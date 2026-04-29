function signup() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let pass = document.getElementById("password").value;

    if (name === "" || email === "" || pass === "") {
        alert("Please fill all fields");
        return;
    }

    // Save user (simple demo)
    localStorage.setItem("user", name);

    alert("Account created successfully!");

    window.location.href = "index.html";
}