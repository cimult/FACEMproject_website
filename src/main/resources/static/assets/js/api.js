const API_BASE_URL = "/api";
const USE_REMOTE_API = true;

const API = {
  async getClubs() {
    if (!USE_REMOTE_API) return Promise.resolve(CLUBS);
    const res = await fetch(`${API_BASE_URL}/clubs`);
    if (!res.ok) throw new Error("Impossible de charger les clubs");
    return res.json();
  },

  async getClubById(id) {
    if (!USE_REMOTE_API) return Promise.resolve(CLUBS.find(c => c.id === id) || null);
    const res = await fetch(`${API_BASE_URL}/clubs/${id}`);
    if (!res.ok) throw new Error("Club introuvable");
    return res.json();
  },

  async getArticles() {
    if (!USE_REMOTE_API) return Promise.resolve(ARTICLES);
    const res = await fetch(`${API_BASE_URL}/articles`);
    if (!res.ok) throw new Error("Impossible de charger les articles");
    return res.json();
  },

  async getArticleById(id) {
    if (!USE_REMOTE_API) return Promise.resolve(ARTICLES.find(a => a.id === id) || null);
    const res = await fetch(`${API_BASE_URL}/articles/${id}`);
    if (!res.ok) throw new Error("Article introuvable");
    return res.json();
  },

  async getPartners() {
    if (!USE_REMOTE_API) return Promise.resolve(PARTNERS);
    const res = await fetch(`${API_BASE_URL}/partners`);
    if (!res.ok) throw new Error("Impossible de charger les partenaires");
    return res.json();
  },

  async submitContactForm(payload) {
    if (!USE_REMOTE_API) {
      console.info("[FACEM] Formulaire de contact (mode statique) :", payload);
      return Promise.resolve({ success: true });
    }
    const res = await fetch(`${API_BASE_URL}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("Échec de l'envoi du message");
    return res.json();
  },

  async subscribeNewsletter(email) {
    if (!USE_REMOTE_API) {
      console.info("[FACEM] Inscription newsletter (mode statique) :", email);
      return Promise.resolve({ success: true });
    }
    const res = await fetch(`${API_BASE_URL}/newsletter`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    });
    if (!res.ok) throw new Error("Échec de l'inscription");
    return res.json();
  }
};
