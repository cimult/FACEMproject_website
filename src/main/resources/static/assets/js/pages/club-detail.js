document.addEventListener("DOMContentLoaded", async () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const clubs = await API.getClubs();
  const club = (id && await API.getClubById(id)) || clubs[0];
  const root = document.getElementById("club-detail-root");
  if (!club || !root) return;

  document.title = `${club.name} | FACEM — ${SITE_CONFIG.university}`;

  root.innerHTML = `
    <section class="hero" style="padding-top:64px;padding-bottom:64px;">
      <div class="container grid grid-2" style="align-items:center;gap:56px;">
        <div>
          <span class="eyebrow">${club.category}</span>
          <h1 class="display-lg mt-2">${club.name}</h1>
          <p class="body-lg mt-2">${club.summary}</p>
          <div class="hero-actions" style="justify-content:flex-start;">
            <a href="contact.html" class="btn btn-accent">Rejoindre le club</a>
            <a href="clubs.html" class="btn btn-secondary">Voir tous les clubs</a>
          </div>
        </div>
        ${placeholderImg(club.gradient, "club", "reveal")}
      </div>
    </section>

    <section class="section-tight">
      <div class="container grid grid-2" style="align-items:start;">
        <div class="glass-card reveal" style="padding:40px;">
          <span class="label text-secondary">Notre mission</span>
          <h2 class="headline-lg mt-1 mb-2">${club.category} au service du campus</h2>
          <p class="body-lg">${club.description}</p>
          <div class="flex gap-sm mt-3" style="flex-wrap:wrap;">
            ${club.tags.map(t => `<span class="chip">${t}</span>`).join("")}
          </div>
        </div>
        <div class="card reveal">
          <h3 class="headline-md mb-3">Informations pratiques</h3>
          <ul style="display:flex;flex-direction:column;gap:16px;">
            <li><span class="label text-secondary">Membres actifs</span><br/>${club.members}</li>
            <li><span class="label text-secondary">Créé en</span><br/>${club.founded}</li>
            <li><span class="label text-secondary">Réunions</span><br/>${club.meetings}</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section-tight">
      <div class="container">
        <h2 class="headline-lg mb-3 text-center">Projets actifs</h2>
        <div class="grid grid-2">
          ${club.projects.map(p => `
            <div class="card reveal">
              <h3 class="headline-md mb-1">${p.name}</h3>
              <p class="body-md">${p.desc}</p>
            </div>
          `).join("")}
        </div>
      </div>
    </section>

    <section class="section-tight">
      <div class="container">
        <h2 class="headline-lg mb-4 text-center">Prochains rendez-vous</h2>
        <div class="timeline">
          ${club.timeline.map((t, i) => `
            <div class="timeline-item ${i % 2 ? 'reverse' : ''} reveal">
              <div class="timeline-label">
                <h4 class="headline-md" style="font-size:1.2rem;">${t.title}</h4>
                <p class="caption">${t.place}</p>
              </div>
              <div class="timeline-dot"></div>
              <div class="timeline-card card">
                <p class="body-md">${t.desc}</p>
                <span class="label text-secondary" style="display:block;margin-top:12px;">${t.when}</span>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    </section>

    <section class="section-tight">
      <div class="container">
        <div class="cta-dark reveal">
          <h2 class="display-lg">Prêt à <span class="text-secondary">nous rejoindre</span> ?</h2>
          <p class="body-lg max-w-md mx-auto mt-2">Aucune expérience préalable requise, seulement de la curiosité et l'envie de contribuer à la vie du campus.</p>
          <div class="hero-actions">
            <a href="contact.html" class="btn btn-accent">Devenir membre</a>
            <a href="clubs.html" class="btn btn-secondary">Explorer d'autres clubs</a>
          </div>
        </div>
      </div>
    </section>
  `;

  initScrollReveal();
});
