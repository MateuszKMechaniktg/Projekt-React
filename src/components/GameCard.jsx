
import { Link } from "react-router-dom";
import { FaStar, FaHeart } from "react-icons/fa";
import { useFavorites } from "../context/FavoritesContext";
import "../styles/gameCard.css";

function GameCard({ game }) {
    const { favorites, addFavorite, removeFavorite } = useFavorites();

    const isFavorite = favorites.some(
        (item) => item.id === game.id
    );

    const handleFavorite = (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (isFavorite) {
            removeFavorite(game.id);
        } else {
            addFavorite(game);
        }
    };

    return (
        <Link to={`/game/${game.id}`}>
            <div className="game-card">
                <div className="game-image">
                    <img src={game.background_image} alt={game.name} />

                    <button
                        className={`favorite-button ${isFavorite ? "active" : ""}`}
                        onClick={handleFavorite}
                    >
                        <FaHeart
                            color={isFavorite ? "#ff4757" : "white"}
                        />
                    </button>
                </div>

                <div className="game-info">
                    <h3>{game.name}</h3>
                    <p><FaStar /> {game.rating || "Brak oceny"}</p>
                    <p>Premiera: {game.released || "Nieznana"}</p>
                </div>
            </div>
        </Link>
    );
}

export default GameCard;
