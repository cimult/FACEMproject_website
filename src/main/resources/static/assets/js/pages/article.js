document.addEventListener("DOMContentLoaded", async () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const articles = await API.getArticles();
  const article = (id && await API.getArticleById(id)) || articles[0];
  const root = document.getElementById("article-root");
  if (!article || !root) return;

  document.title = `${article.title} | Magazine FACEM`;

  const related = articles.filter(a => a.id !== article.id).slice(0, 2);

  root.innerHTML = `
    <section class="section-tight" style="padding-top:56px;">
      <div class="container max-w-lg">
        <a href="magazine.html" class="label text-secondary reveal">${ICONS.arrow} Retour au magazine</a>
        <span class="eyebrow mt-3" style="display:inline-flex;">${article.category}</span>
        <h1 class="display-lg mt-2 reveal">${article.title}</h1>
        <div class="flex gap-md mt-3 caption" style="align-items:center;">
          <span>Par ${article.author}</span><span>•</span><span>${article.date}</span><span>•</span><span>${article.readTime} de lecture</span>
        </div>
      </div>
    </section>

    <section class="section-tight" style="padding-top:0;">
      <div class="container max-w-lg">
        ${placeholderImg(article.gradient, "club", "reveal")}
        <div class="body-lg mt-4 reveal" style="display:flex;flex-direction:column;gap:22px;">
          ${article.content.map((p, i) => i === 1
            ? `<blockquote style="border-left:3px solid var(--color-secondary);padding-left:24px;font-family:var(--font-display);font-size:1.4rem;font-weight:700;color:var(--color-primary);">${p}</blockquote>`
            : `<p>${p}</p>`).join("")}
        </div>
      </div>
    </section>

    <section class="section-tight">
      <div class="container max-w-lg">
        <h2 class="headline-lg mb-3">Articles liés</h2>
        <div class="grid grid-2">
          ${related.map(a => `
            <a href="article.html?id=${a.id}" class="card reveal" style="display:block;">
              ${placeholderImg(a.gradient, "club")}
              <span class="label text-secondary" style="display:block;margin-top:16px;">${a.category}</span>
              <h3 class="headline-md mt-1">${a.title}</h3>
              <p class="caption mt-1">${a.readTime} de lecture</p>
            </a>
          `).join("")}
        </div>
      </div>
    </section>
  `;

  document.querySelector(".ph-img").style.aspectRatio = "16/8";
  document.querySelector(".ph-img").style.borderRadius = "var(--radius-md)";

  initScrollReveal();
});
