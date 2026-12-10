import { useFavorites } from "../context/FavoritesContext";
import GameList from "../components/GameList";

function Favorites() {
  const { favorites } = useFavorites();

  return (
    <div className="container">
      <h2 style={{ marginTop: "10px" }}>Ulubione gry</h2>

      {favorites.length === 0 ? (
        <header>
          <p>Nie masz jeszcze żadnych ulubionych gier.</p>
        </header>
      ) : (
        <GameList games={favorites} />
      )}
    </div>
  );
}

export default Favorites;