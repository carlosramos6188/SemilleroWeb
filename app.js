let formLogin = document.getElementById("formLogin");

if (formLogin) {
    formLogin.addEventListener("submit", function(e) {
        e.preventDefault();

        let correo = document.getElementById("correo").value.trim();
        let password = document.getElementById("password").value.trim();

        let usuario;

        if (correo === "admin@uni.com" && password === "1234") {
            usuario = { correo: correo, rol: "admin" };
        } else if (correo === "estudiante@uni.com" && password === "1234") {
            usuario = { correo: correo, rol: "estudiante" };
        } else {
            alert("Usuario o contraseña incorrectos");
            return;
        }

        localStorage.setItem("usuario", JSON.stringify(usuario));
        window.location.href = "dashboard.html";
    });
}