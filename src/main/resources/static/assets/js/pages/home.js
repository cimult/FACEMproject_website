document.addEventListener("DOMContentLoaded", async () => {
  const clubs = (await API.getClubs()).slice(0, 4);
  const clubsGrid = document.getElementById("home-clubs-grid");
  if (clubsGrid) {
    clubsGrid.innerHTML = clubs.map((c, i) => `
      <a href="club-detail.html?id=${c.id}" class="glass-card tilt-${i % 2 === 0 ? 'l' : 'r'} reveal" style="padding:20px;display:block;">
        <div class="ph-img" style="aspect-ratio:4/3;border-radius:var(--radius);margin-bottom:16px;--ph-a:${c.gradient[0]};--ph-b:${c.gradient[1]}">${ICONS.club}</div>
        <span class="label text-secondary">${c.tag}</span>
        <h3 class="headline-md mt-1">${c.name}</h3>
      </a>
    `).join("");
  }

  const articles = (await API.getArticles());
  const featured = articles[0];
  const rest = articles.slice(1, 4);

  const featuredEl = document.getElementById("home-featured-article");
  if (featuredEl && featured) {
    featuredEl.innerHTML = `
      <a href="article.html?id=${featured.id}" class="article-card reveal" style="display:block;">
        <div class="ph-img" style="aspect-ratio:4/3;border-radius:var(--radius-md);margin-bottom:32px;--ph-a:${featured.gradient[0]};--ph-b:${featured.gradient[1]}">
          <span class="chip chip-dark" style="position:absolute;top:20px;left:20px;">${ICONS.club} À la une</span>
        </div>
        <div class="flex gap-sm caption mb-1">
          <span>${featured.category}</span><span>•</span><span>${featured.date}</span>
        </div>
        <h3 class="headline-lg mb-2">${featured.title}</h3>
        <p class="body-lg">${featured.excerpt}</p>
        <p class="label mt-2">Par ${featured.author}</p>
      </a>`;
  }

  const sideEl = document.getElementById("home-side-articles");
  if (sideEl) {
    sideEl.innerHTML = rest.map(a => `
      <a href="article.html?id=${a.id}" class="article-row reveal" style="display:flex;">
        <div class="ph-img" style="--ph-a:${a.gradient[0]};--ph-b:${a.gradient[1]}">${ICONS.club}</div>
        <div>
          <span class="label text-secondary">${a.category}</span>
          <h4>${a.title}</h4>
          <p class="body-md" style="font-size:0.9rem;">${a.excerpt}</p>
        </div>
      </a>`).join("");
  }

  initScrollReveal();
});
