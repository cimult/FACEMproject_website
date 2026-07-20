/**
 * ============================================================================
 *  main.js — Comportements communs à toutes les pages
 *  (en-tête, pied de page, menu mobile, révélation au scroll, formulaires)
 * ============================================================================
 */

const ICONS = {
  search: '<svg class="icon" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>',
  arrow: '<svg class="icon" viewBox="0 0 24 24"><path d="M5 12h14M13 5l7 7-7 7"/></svg>',
  menu: '<svg class="icon" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  close: '<svg class="icon" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  pin: '<svg class="icon" viewBox="0 0 24 24"><path d="M12 21s7-6.6 7-12a7 7 0 10-14 0c0 5.4 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
  phone: '<svg class="icon" viewBox="0 0 24 24"><path d="M4 5c0 8.5 6.5 15 15 15l3-4-6-3-2 2c-2.5-1.2-4.3-3-5.5-5.5l2-2-3-6z"/></svg>',
  mail: '<svg class="icon" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  clock: '<svg class="icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>',
  send: '<svg class="icon" viewBox="0 0 24 24"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>',
  check: '<svg class="icon" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg>',
  facebook: '<svg class="icon" viewBox="0 0 24 24"><path d="M14 9h3V6h-3c-2 0-3.5 1.5-3.5 3.5V11H8v3h2.5v7h3v-7H16l.5-3h-3V9.6c0-.4.3-.6.5-.6z"/></svg>',
  instagram: '<svg class="icon" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>',
  linkedin: '<svg class="icon" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7M7 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 13v4"/></svg>',
  club: '<svg class="icon" viewBox="0 0 24 24"><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><circle cx="12" cy="18" r="3"/><path d="M8 8l2 7M16 8l-2 7"/></svg>'
};

/** Construit un bloc image de substitution (dégradé + icône) tant qu'aucune
 *  vraie photo n'est fournie par le backend / la médiathèque du club. */
function placeholderImg(gradient, iconKey = "club", extraClass = "") {
  const [a, b] = gradient || ["#181c22", "#6b38d4"];
  const icon = ICONS[iconKey] || ICONS.club;
  return `<div class="ph-img ${extraClass}" style="--ph-a:${a};--ph-b:${b}">${icon}</div>`;
}

function renderHeader(activePage) {
  const links = NAV_LINKS.map(l =>
    `<li><a href="${l.href}" class="${l.href === activePage ? 'active' : ''}">${l.label}</a></li>`
  ).join("");

  return `
  <div class="container">
    <a href="index.html" class="brand">
      <img src="assets/img/logoFacem.jpg" alt="FACEM" class="brand-mark">
      <span>${SITE_CONFIG.orgShortName}<small>${SITE_CONFIG.university}</small></span>
    </a>
    <ul class="nav-links">${links}</ul>
    <div class="header-actions">
      <div class="nav-search">
        ${ICONS.search}
        <input type="search" placeholder="Rechercher un club, un article…" aria-label="Recherche" id="global-search-input"/>
      </div>
      <a href="clubs.html" class="btn btn-primary btn-sm">Explorer</a>
      <button class="nav-toggle" id="nav-toggle" aria-label="Ouvrir le menu" aria-expanded="false">${ICONS.menu}</button>
    </div>
  </div>`;
}

function renderFooter() {
  return `
  <div class="container">
    <div class="footer-grid">
      <div>
        <div class="brand mb-2"><img src="assets/img/logoFacem.jpg" alt="FACEM" class="brand-mark"><span>${SITE_CONFIG.orgShortName}</span></div>
        <p class="body-md max-w-sm">${SITE_CONFIG.orgFullName}. Fédérer, accompagner et faire rayonner les clubs étudiants de l'${SITE_CONFIG.university}.</p>
        <div class="social-row mt-3">
          <a href="${SITE_CONFIG.social.facebook}" aria-label="Facebook">${ICONS.facebook}</a>
          <a href="${SITE_CONFIG.social.instagram}" aria-label="Instagram">${ICONS.instagram}</a>
          <a href="${SITE_CONFIG.social.linkedin}" aria-label="LinkedIn">${ICONS.linkedin}</a>
        </div>
      </div>
      <div>
        <h5>Navigation</h5>
        <ul>
          <li><a href="index.html">Accueil</a></li>
          <li><a href="clubs.html">Clubs</a></li>
          <li><a href="magazine.html">Magazine</a></li>
          <li><a href="about.html">À propos</a></li>
        </ul>
      </div>
      <div>
        <h5>Ressources</h5>
        <ul>
          <li><a href="partners.html">Partenaires</a></li>
          <li><a href="contact.html">Contact</a></li>
          <li><a href="clubs.html">Proposer un club</a></li>
        </ul>
      </div>
      <div>
        <h5>Nous contacter</h5>
        <ul>
          <li>${ICONS.pin} ${SITE_CONFIG.address}</li>
          <li>${ICONS.mail} ${SITE_CONFIG.email}</li>
          <li>${ICONS.phone} ${SITE_CONFIG.phone}</li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2026 ${SITE_CONFIG.orgShortName} — ${SITE_CONFIG.university}. Tous droits réservés.</p>
      <div class="flex gap-md">
        <a href="#">Mentions légales</a>
        <a href="#">Politique de confidentialité</a>
      </div>
    </div>
  </div>`;
}

function mountLayout(activePage) {
  const headerEl = document.getElementById("site-header");
  const footerEl = document.getElementById("site-footer");
  if (headerEl) headerEl.innerHTML = renderHeader(activePage);
  if (footerEl) footerEl.innerHTML = renderFooter();

  const toggle = document.getElementById("nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const header = document.querySelector(".site-header");
      const isOpen = header.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.innerHTML = isOpen ? ICONS.close : ICONS.menu;
    });
  }

  const globalSearch = document.getElementById("global-search-input");
  if (globalSearch) {
    globalSearch.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && globalSearch.value.trim()) {
        window.location.href = `clubs.html?q=${encodeURIComponent(globalSearch.value.trim())}`;
      }
    });
  }
}

/** Observe les éléments .reveal pour une apparition douce au scroll. */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(el => observer.observe(el));
}

/** Branche un formulaire newsletter générique (data-newsletter-form). */
function initNewsletterForms() {
  document.querySelectorAll("[data-newsletter-form]").forEach(form => {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const button = form.querySelector("button");
      const original = button.innerHTML;
      button.disabled = true;
      button.innerHTML = "Envoi…";
      try {
        await API.subscribeNewsletter(input.value);
        button.innerHTML = "Inscrit ✓";
        input.value = "";
        setTimeout(() => { button.innerHTML = original; button.disabled = false; }, 2200);
      } catch (err) {
        button.innerHTML = "Erreur, réessayez";
        button.disabled = false;
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  mountLayout(page);
  initScrollReveal();
  initNewsletterForms();
  // Nouveaux éléments injectés dynamiquement par page (clubs, articles...)
  // doivent aussi être observés : chaque page appelle initScrollReveal()
  // à nouveau après son propre rendu (voir assets/js/pages/*.js).
});
