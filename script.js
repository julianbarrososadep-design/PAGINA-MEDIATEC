const form = document.getElementById("loginForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const password = document.getElementById("password").value;

    if (usuario === "" || password === "") {
        alert("Por favor completa todos los campos");
    } else {
        
        window.location.href = "pagi.html";
    }
});