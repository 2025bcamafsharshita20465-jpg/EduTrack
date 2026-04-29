function login() {
    let email = document.getElementById("email").value;
    let pass = document.getElementById("password").value;

    if (email === "" || pass === "") {
        alert("Please fill all fields");
        return;
    }

    // simple login (demo)
    localStorage.setItem("user", email);

    window.location.href = "index.html";
}