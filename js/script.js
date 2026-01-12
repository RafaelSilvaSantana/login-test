// Usuário e senha simulados (como backend)
const userDB = {
    username: "admin",
    password: "1234"
};

function login() {
    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();
    const error = document.getElementById("error");

    error.textContent = "";

    if (!user || !pass) {
        error.textContent = "Preencha todos os campos!";
        return;
    }

    if (user === userDB.username && pass === userDB.password) {
        alert("Login realizado com sucesso!");
        // window.location.href = "dashboard.html";
    } else {
        error.textContent = "Usuário ou senha inválidos!";
    }
}

// Login com ENTER
document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") login();
});

// Dark / Light Mode
function toggleTheme() {
    const body = document.body;
    const icon = document.querySelector(".theme-toggle i");

    body.classList.toggle("light");
    body.classList.toggle("dark");

    icon.classList.toggle("fa-moon");
    icon.classList.toggle("fa-sun");
}
