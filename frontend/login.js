function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (user === "admin" && pass === "1234") {
        window.location.href = "index.html";
    } else {
        document.getElementById("msg").innerHTML = "Invalid login";
    }
}

function forgotPassword() {
    alert("Demo password: 1234");
}