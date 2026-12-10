import { useParams } from "react-router-dom";
import useGameDetails from "../hooks/useGameDetails";
import "../styles/details.css";

function GameDetails() {
    const { id } = useParams();

    const { game, loading, error } = useGameDetails(id);

    if (loading) {
        return <p className="loader">Ładowanie gry...</p>;
    }

    if (error) {
        return <p className="error-message">{error}</p>;
    }

    if (!game) {
        return <p className="error-message">Nie znaleziono gry.</p>;
    }

    return (
        <div className="container">
            <h2>{game.name}</h2>

            <img
                src={game.background_image}
                alt={game.name}
            />

            <p className="rating">Ocena: {game.rating}</p>
            <p>Data premiery: {game.released || "Nieznana"}</p>
            <p>
                Gatunki:{" "}
                {game.genres?.map((genre) => genre.name).join(", ") || "Brak danych"}
            </p>
            <p>
                Platformy:{" "}
                {game.platforms?.map((platform) => platform.platform.name).join(", ") || "Brak danych"}
            </p>

            <h1>Opis gry</h1>

            <div className="description" dangerouslySetInnerHTML={{ __html: game.description || "Brak opisu." }} />
        </div>
    );
}

export default GameDetails;
