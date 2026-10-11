
const BASE_URL = "http://localhost:3000";

// Fonction fetcher utilisée par SWR
// credentials: 'include' => le cookie chapter_session est envoyé au backend
export async function fetcher(url, options = {}) {
  const response = await fetch(`${BASE_URL}${url}`, { credentials: 'include', ...options });

  if (!response.ok) {
    // Utiliser le message renvoyé par le backend s'il existe
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message || "Erreur lors de la requête");
  }

  // 204 No Content (ex. après une suppression) : pas de JSON à lire
  if (response.status === 204) {
    return null;
  }

  return response.json();
}

// Créer un article (admin)
export function createArticle(article) {
  return fetcher("/api/articles", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(article),
  });
}

// Modifier un article (admin)
export function updateArticle(id, article) {
  return fetcher(`/api/articles/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(article),
  });
}

// Supprimer un article (admin)
export function deleteArticle(id) {
  return fetcher(`/api/articles/${id}`, { method: "DELETE" });
}
