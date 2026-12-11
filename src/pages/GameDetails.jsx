import { useParams } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import useGameDetails from "../hooks/useGameDetails";
import { useFavorites } from "../context/FavoritesContext";
import "../styles/details.css";

function GameDetails() {
    const { id } = useParams();

    const { game, loading, error } = useGameDetails(id);

    const { favorites, addFavorite, removeFavorite } = useFavorites();

    if (loading) {
        return <p className="loader">Ładowanie gry...</p>;
    }

    if (error) {
        return <p className="error-message">{error}</p>;
    }

    if (!game) {
        return <p className="error-message">Nie znaleziono gry.</p>;
    }

    const isFavorite = favorites.some(
        (item) => item.id === game.id
    );

    const handleFavorite = () => {
        if (isFavorite) {
            removeFavorite(game.id);
        } else {
            addFavorite(game);
        }
    };

    return (
        <div className="container details-container">
            <h1>{game.name}</h1>

            <img
                src={game.background_image}
                alt={game.name}
            />

            <button
                className={`favorite ${isFavorite ? "active" : ""}`}
                onClick={handleFavorite}
            >
                <FaHeart color={isFavorite ? "#ff4757" : "white"} />
                {isFavorite ? "Usuń z ulubionych" : "Dodaj do ulubionych"}
            </button>

            <div className="ratings">
                <p>RAWG: {game.rating || "Brak danych"}</p>
                <p>Metacritic: {game.metacritic || "Brak oceny"}/100</p>
            </div>
            <p>Data premiery: {game.released || "Nieznana"}</p>
            <p>
                Gatunki:{" "}
                {game.genres?.map((genre) => genre.name).join(", ") || "Brak danych"}
            </p>
            <p>
                Platformy:{" "}
                {game.platforms?.map((platform) => platform.platform.name).join(", ") || "Brak danych"}
            </p>

            <h2>Dodatkowe informacje</h2>

            <div className="description">
                <p>
                    Deweloperzy:{" "}
                    {game.developers?.map((developer) => developer.name).join(", ") || "Brak danych"}
                </p>
                <p>
                    Wydawcy:{" "}
                    {game.publishers?.map((publisher) => publisher.name).join(", ") || "Brak danych"}
                </p>
                <p>
                    Średni czas gry: {game.playtime ? `${game.playtime} godzin` : "Brak danych"}
                </p>
            </div>

            {game.website && (
                <p className="website">
                    Oficjalna strona:{" "}
                    <a href={game.website} target="_blank" rel="noopener noreferrer">
                        {game.website}
                    </a>
                </p>
            )}

            <h2>Opis gry</h2>

            <div className="description" dangerouslySetInnerHTML={{ __html: game.description || "Brak opisu." }} />
        </div>
    );
}

export default GameDetails;
