// login.js
document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.querySelector("form");

    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        // seleciona inputs pelo name (mais seguro)
        const email = loginForm.querySelector("input[name='email']").value.trim();
        const password = loginForm.querySelector("input[name='password']").value.trim();
        const username = loginForm.querySelector("input[name='username']").value.trim();

        const savedUser = JSON.parse(localStorage.getItem("user"));

        if (!savedUser) {
            alert("Nenhuma conta encontrada. Faça o cadastro primeiro!");
            return;
        }

        if (savedUser.email === email && savedUser.password === password && savedUser.username === username) {
            alert(`Bem-vindo(a), ${savedUser.username}!`);
            window.location.href = "home.html"; 
        } else {
            alert("Email ou senha incorretos!");
        }

        loginForm.reset();
    });
});