document.addEventListener("DOMContentLoaded", async () => {
  const articles = await API.getArticles();
  const featured = articles[0];
  const rest = articles.slice(1);

  const featuredEl = document.getElementById("magazine-featured");
  if (featuredEl && featured) {
    featuredEl.innerHTML = `
      <a href="article.html?id=${featured.id}" class="reveal" style="display:block;">
        <span class="eyebrow">Édition du moment</span>
        <h1 class="display-lg mt-2">${featured.title}</h1>
        <p class="body-lg mt-2 max-w-lg">${featured.excerpt}</p>
        <div class="flex gap-md mt-3" style="align-items:center;">
          <span class="btn btn-primary btn-sm">Lire l'article</span>
          <span class="caption">${featured.author} · ${featured.readTime} de lecture</span>
        </div>
      </a>`;
  }

  const featuredImgEl = document.getElementById("magazine-featured-img");
  if (featuredImgEl && featured) {
    featuredImgEl.innerHTML = placeholderImg(featured.gradient, "club", "reveal");
  }

  const grid = document.getElementById("magazine-grid");
  const filterBar = document.getElementById("magazine-filters");
  let activeCategory = "Toutes";
  const categories = ["Toutes", ...new Set(articles.map(a => a.category))];

  function renderFilters() {
    filterBar.innerHTML = categories.map(cat => `
      <button class="btn ${cat === activeCategory ? 'btn-primary' : 'btn-secondary'} btn-sm filter-btn" data-cat="${cat}">${cat}</button>
    `).join("");
    filterBar.querySelectorAll(".filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.cat;
        renderFilters();
        renderGrid();
      });
    });
  }

  function renderGrid() {
    const filtered = rest.filter(a => activeCategory === "Toutes" || a.category === activeCategory);
    grid.innerHTML = filtered.map(a => `
      <a href="article.html?id=${a.id}" class="card reveal" style="display:block;">
        ${placeholderImg(a.gradient, "club", "")}
        <span class="label text-secondary" style="display:block;margin-top:16px;">${a.category}</span>
        <h3 class="headline-md mt-1 mb-1">${a.title}</h3>
        <p class="body-md">${a.excerpt}</p>
        <div class="flex-between mt-2">
          <span class="caption">${a.author}</span>
          <span class="caption">${a.date}</span>
        </div>
      </a>
    `).join("");
    initScrollReveal();
  }

  renderFilters();
  renderGrid();
  initScrollReveal();
});
