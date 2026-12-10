const API_KEY = import.meta.env.VITE_RAWG_API_KEY;

const BASE_URL = "https://api.rawg.io/api";

export async function getGames(search = "", genre = "") {
  const params = new URLSearchParams({
    key: API_KEY,
    page_size: 20,
    exclude_additions: "true",
    search_precise: "true"
  });

  if (search) {
    params.append("search", search);
  }

  if (genre) {
    params.append("genres", genre);
  }

  const response = await fetch(
    `${BASE_URL}/games?${params.toString()}`
  );

  if (!response.ok) {
    throw new Error("Nie udało się pobrać gier");
  }

  const data = await response.json();

  return data.results.filter(
    (game) =>
      game.rating >= 2 &&
      game.ratings_count >= 3
  );
}

export async function getGenres() {
  const response = await fetch(
    `${BASE_URL}/genres?key=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error("Nie udało się pobrać gatunków");
  }

  const data = await response.json();
  return data.results;
}
