document.addEventListener("DOMContentLoaded", async () => {
  const clubs = await API.getClubs();
  const grid = document.getElementById("clubs-grid");
  const filterBar = document.getElementById("clubs-filters");
  const emptyState = document.getElementById("clubs-empty");
  const params = new URLSearchParams(window.location.search);
  let activeCategory = "Tous";
  let searchTerm = (params.get("q") || "").toLowerCase();

  const categories = ["Tous", ...new Set(clubs.map(c => c.category))];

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
    const filtered = clubs.filter(c => {
      const matchesCategory = activeCategory === "Tous" || c.category === activeCategory;
      const matchesSearch = !searchTerm ||
        c.name.toLowerCase().includes(searchTerm) ||
        c.summary.toLowerCase().includes(searchTerm) ||
        c.tags.some(t => t.toLowerCase().includes(searchTerm));
      return matchesCategory && matchesSearch;
    });

    emptyState.style.display = filtered.length ? "none" : "block";

    grid.innerHTML = filtered.map((c, i) => `
      <a href="club-detail.html?id=${c.id}" class="club-card glass-card ${i % 3 === 1 ? 'tilt-r' : 'tilt-l'} reveal">
        ${placeholderImg(c.gradient, "club")}
        <div class="club-card-body">
          <span class="chip chip-accent">${c.tag}</span>
          <h3 class="mt-2">${c.name}</h3>
          <p class="body-md">${c.summary}</p>
          <div class="meta-row">
            <span class="caption">${c.members} membres</span>
            <span class="label text-secondary">Découvrir ${ICONS.arrow}</span>
          </div>
        </div>
      </a>
    `).join("");
    initScrollReveal();
  }

  const searchInput = document.getElementById("clubs-search-input");
  if (searchInput) {
    searchInput.value = params.get("q") || "";
    searchInput.addEventListener("input", () => {
      searchTerm = searchInput.value.toLowerCase();
      renderGrid();
    });
  }

  renderFilters();
  renderGrid();
});
