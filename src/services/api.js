const API_KEY = import.meta.env.VITE_RAWG_API_KEY;

const BASE_URL = "https://api.rawg.io/api";

export async function getGames() {
  const response = await fetch(
    `${BASE_URL}/games?key=${API_KEY}&page_size=20`
  );

  if (!response.ok) {
    throw new Error("Nie udało się pobrać gier");
  }

  const data = await response.json();
  return data.results;
}