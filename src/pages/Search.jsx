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
    const [validationError, setValidationError] = useState("");
    const [ordering, setOrdering] = useState("-added");

    const { games, genres, tags, loading, error, loadingMore, hasMore, loadMore } =
        useGames(filters.search, filters.genre, filters.tag, ordering);

    const handleSubmit = (e) => {
        e.preventDefault();
        const cleanSearch = search.trim();

        if (!cleanSearch && !genre && !tag) {
            setValidationError("Wpisz nazwę gry albo wybierz gatunek lub tag.");
            return;
        }

        setValidationError("");
        setFilters({ search: cleanSearch, genre, tag });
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
                        maxLength={80}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setValidationError("");
                        }}
                    />


                    <div className="select-wrapper">
                        <select
                            value={genre}
                            onChange={(e) => {
                                setGenre(e.target.value);
                                setValidationError("");
                            }}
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
                            onChange={(e) => {
                                setTag(e.target.value);
                                setValidationError("");
                            }}
                        >
                            <option value="">Tagi</option>

                            {tags.map((item) => (
                                <option key={item.id} value={item.slug}>
                                    {item.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="select-wrapper">
                        <select
                            value={ordering}
                            onChange={(e) => setOrdering(e.target.value)}
                        >
                            <option value="-added">Najpopularniejsze</option>
                            <option value="-rating">Najwyżej oceniane</option>
                            <option value="rating">Najniżej oceniane</option>
                            <option value="-released">Najnowsze</option>
                            <option value="released">Najstarsze</option>
                            <option value="name">Nazwa A-Z</option>
                            <option value="-name">Nazwa Z-A</option>
                        </select>
                    </div>

                    <button type="submit">
                        Szukaj
                    </button>
                </form>
                {validationError && <p className="error-message" role="alert">{validationError}</p>}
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
