document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const success = document.getElementById("contact-form-success");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const button = form.querySelector('button[type="submit"]');
    const original = button.innerHTML;
    button.disabled = true;
    button.innerHTML = "Envoi en cours…";

    const data = Object.fromEntries(new FormData(form).entries());
    try {
      await API.submitContactForm(data);
      success.classList.add("visible");
      form.reset();
    } catch (err) {
      alert("Une erreur est survenue. Merci de réessayer ou de nous écrire directement à " + SITE_CONFIG.email);
    } finally {
      button.disabled = false;
      button.innerHTML = original;
    }
  });
});
