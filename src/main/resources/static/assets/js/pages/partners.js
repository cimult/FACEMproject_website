document.addEventListener("DOMContentLoaded", async () => {
  const partners = await API.getPartners();
  const grid = document.getElementById("partners-grid");
  if (grid) {
    grid.innerHTML = partners.map(p => `
      <div class="card reveal">
        <span class="chip chip-accent">${p.type}</span>
        <h3 class="headline-md mt-2 mb-1">${p.name}</h3>
        <p class="body-md">${p.desc}</p>
      </div>
    `).join("");
    initScrollReveal();
  }

  const form = document.getElementById("partner-form");
  const success = document.getElementById("partner-form-success");
  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const button = form.querySelector('button[type="submit"]');
      button.disabled = true;
      button.textContent = "Envoi en cours…";
      const data = Object.fromEntries(new FormData(form).entries());
      await API.submitContactForm({ ...data, type: "partenariat" });
      success.classList.add("visible");
      form.reset();
      button.disabled = false;
      button.textContent = "Devenir partenaire";
    });
  }
});
