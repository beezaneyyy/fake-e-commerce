const signupForm = document.querySelector("form");

signupForm.addEventListener("submit", function(e){
    e.preventDefault(); 

    const username = document.querySelector("input[type='text']").value;
    const email = document.querySelector("input[type='email']").value;
    const password = document.querySelector("input[type='password']").value;

    if(!username || !email || !password){
        alert("Preencha todos os campos!");
        return;
    }

    const user = { username, email, password };

    localStorage.setItem("user", JSON.stringify(user));

    alert("Conta criada com sucesso!");
    window.location.href = "home.html"; 
    signupForm.reset();
});