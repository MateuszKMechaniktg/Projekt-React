const API_KEY = import.meta.env.VITE_RAWG_API_KEY;

const BASE_URL = "https://api.rawg.io/api";

export async function getGames(search = "", genre = "", tag = "", page = 1) {
  const params = new URLSearchParams({
    key: API_KEY,
    page_size: 20,
    page: page,
    exclude_additions: "true"
  });

  if (search) {
    params.append("search", search);
  }

  if (genre) {
    params.append("genres", genre);
  }

  if (tag) {
    params.append("tags", tag);
  }

  const response = await fetch(
    `${BASE_URL}/games?${params.toString()}`
  );

  if (!response.ok) {
    throw new Error("Nie udało się pobrać gier");
  }

  const data = await response.json();

  return {
    games: data.results.filter(
      (game) =>
        game.ratings_count >= 3
    ),
    next: data.next
  };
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


export async function getTags() {
  const params = new URLSearchParams({
    key: API_KEY,
    page_size: 40
  });

  const response = await fetch(
    `${BASE_URL}/tags?${params.toString()}`
  );

  if (!response.ok) {
    throw new Error("Nie udało się pobrać tagów");
  }

  const data = await response.json();
  return data.results;
}


export async function getGameDetails(id) {
  const response = await fetch(
    `${BASE_URL}/games/${id}?key=${API_KEY}`
  );

  if (!response.ok) {
    throw new Error("Nie udało się pobrać szczegółów gry");
  }

  return await response.json();
}



const SUGGESTIONS_URL = "https://jsonplaceholder.typicode.com/posts";

// RAWG nie udostępnia endpointu POST do wysyłania propozycji gier, więc poniższa funkcja jest jedynie przykładem i nie będzie działać w rzeczywistości.
export async function createGameSuggestion(suggestion) {
  const response = await fetch(SUGGESTIONS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: suggestion.title,
      body: suggestion.reason,
      userId: 1
    })
  });

  if (!response.ok) {
    throw new Error("Nie udało się wysłać propozycji gry");
  }

  return await response.json();
}
