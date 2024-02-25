// ===== Helper centralisé pour l'API The Movie DB (TMDB) =====

export const KEY_API = "c8bf288bee8edc7e6ac610fda396d4d4";
const BASE = "https://api.themoviedb.org/3";

// Bases d'images TMDB
export const IMG = "https://image.tmdb.org/t/p/w500"; // affiches / acteurs
export const IMG_BACKDROP = "https://image.tmdb.org/t/p/original"; // bannières

// Appel générique : tmdb("/movie/popular", { page: 1 })
export async function tmdb(path, params = {}) {
  const url = new URL(BASE + path);
  url.searchParams.set("api_key", KEY_API);
  url.searchParams.set("language", "fr-FR");
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }

  const response = await fetch(url);
  if (!response.ok) throw new Error(`Erreur TMDB ${response.status}`);
  return response.json();
}

// Convertit une note /10 en pourcentage entier (7.4 -> 74)
export function toPercent(voteAverage) {
  return Math.round((voteAverage || 0) * 10);
}

// Formate "2023-12-21" -> "21/12/2023"
export function formatDate(dateStr) {
  if (!dateStr) return "";
  return dateStr.split("-").reverse().join("/");
}
