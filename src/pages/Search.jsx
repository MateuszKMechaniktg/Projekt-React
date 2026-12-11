import { useState } from "react";
import useGames from "../hooks/useGames";
import GameList from "../components/GameList";
import "../styles/header.css";
import "../styles/form.css";

function Search() {
    const [search, setSearch] = useState("");
    const [genre, setGenre] = useState("");
    const [tag, setTag] = useState("");
    const [filters, setFilters] = useState({ search: "", genre: "", tag: "" });

    const { games, genres, tags, loading, error, loadingMore, hasMore, loadMore } =
        useGames(filters.search, filters.genre, filters.tag);

    const handleSubmit = (e) => {
        e.preventDefault();
        setFilters({ search: search.trim(), genre, tag });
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
                    />


                    <div className="select-wrapper">
                        <select
                            value={genre}
                            onChange={(e) => setGenre(e.target.value)}
                        >
                            <option value="">Gatunki</option>

                            {genres.map((item) => (
                                <option key={item.id} value={item.slug}>
                                    {item.name}
                                </option>
                            ))}
                        </select>
                    </div>


                    <div className="select-wrapper">
                        <select
                            value={tag}
                            onChange={(e) => setTag(e.target.value)}
                        >
                            <option value="">Tagi</option>

                            {tags.map((item) => (
                                <option key={item.id} value={item.slug}>
                                    {item.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <button type="submit">
                        Szukaj
                    </button>
                </form>
            </header>

            {loading && (
                <p className="loader">Ładowanie gier...</p>
            )}

            {error && (
                <p className="error-message">{error}</p>
            )}

            {!loading && !error && games.length === 0 && (
                <p className="error-message">
                    Nie znaleziono gier.
                </p>
            )}

            {!loading && !error && games.length > 0 && (
                <>
                    <h2>Wyniki wyszukiwania</h2>
                    <GameList games={games} />

                    {hasMore && (
                        <button
                            className="load-more"
                            onClick={loadMore}
                            disabled={loadingMore}
                        >
                            {loadingMore ? "Ładowanie..." : "Wczytaj więcej gier"}
                        </button>
                    )}
                </>
            )}
        </div>
    );
}

export default Search;
