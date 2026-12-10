
import { useState } from "react";
import useGames from "../hooks/useGames";
import GameList from "../components/GameList";
import "../styles/header.css";

function Search() {
    const [search, setSearch] = useState("");
    const [query, setQuery] = useState("");

    const { games, loading, error } = useGames(query);

    const handleSubmit = (e) => {
        e.preventDefault();

        setQuery(search.trim());
    };

    return (
        <div className="container">
            <header>
                <h1>Wyszukiwarka gier</h1>

                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Wpisz nazwę gry..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        minLength="1"
                    />

                    <button type="submit">
                        Szukaj
                    </button>
                </form>
            </header>

            {loading && (
                <p className="loader">
                    Ładowanie gier...
                </p>
            )}

            {error && <p className="error-message">{error}</p>}

            {!loading && !error && query && games.length === 0 && (
                <p className="error-message">Nie znaleziono gier.</p>
            )}

            {!loading && !error && query && games.length > 0 && (
                <GameList games={games} />
            )}
        </div>
    );
}

export default Search;
