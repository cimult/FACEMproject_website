document.addEventListener("DOMContentLoaded", () => {

    const passwordInput = document.getElementById("password");
    const togglePassword = document.getElementById("togglePassword");
    const loginForm = document.getElementById("loginForm");
    const loginButton = document.querySelector(".btn-login");

    /* AFFICHAGE / MASQUAGE DU MOT DE PASSE */
    if (togglePassword && passwordInput) {
        togglePassword.addEventListener("click", () => {
            const icon = togglePassword.querySelector("i");

            if (passwordInput.type === "password") {
                passwordInput.type = "text";
                icon.classList.remove("fa-eye-slash");
                icon.classList.add("fa-eye");
            } else {
                passwordInput.type = "password";
                icon.classList.remove("fa-eye");
                icon.classList.add("fa-eye-slash");
            }
        });
    }

    /* EFFET LOADING AU MOMENT DE LA SOUMISSION */
    if (loginForm && loginButton) {
        loginForm.addEventListener("submit", () => {
            // Désactive le bouton pour éviter les doubles clics
            loginButton.disabled = true;

            // Changement dynamique du texte
            const btnText = loginButton.querySelector(".btn-text");
            if (btnText) btnText.textContent = "Connexion en cours...";

            // Remplacement de la flèche par un spinner animé
            const btnIcon = loginButton.querySelector(".btn-icon");
            if (btnIcon) {
                btnIcon.className = "fa-solid fa-circle-notch fa-spin btn-icon";
            }
        });
    }
});