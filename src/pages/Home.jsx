import useGames from "../hooks/useGames";
import GameList from "../components/GameList";
import "../styles/header.css";

function Home() {
    const { games, loading, error, loadingMore, hasMore, loadMore } = useGames();

    return (
        <>
            <div className="container">
                <header>
                    <h1>Witaj w GameFinder!</h1>
                    <p>Odkrywaj gry i znajdź swój następny ulubiony tytuł.</p>
                </header>

                <h2>Popularne gry</h2>

                {loading && (
                    <p className="loader">
                        Ładowanie gier...
                    </p>
                )}

                {error && <p>{error}</p>}

                {!loading && !error && games.length === 0 && (
                    <p>Nie znaleziono gier.</p>
                )}

                {!loading && !error &&  games.length > 0 && (
                    <GameList games={games} />
                )}

                {!loading && hasMore && games.length > 0 && (
                    <button 
                        className="load-more"
                        onClick={loadMore}
                        disabled={loadingMore}
                    >
                        {loadingMore? "Ładowanie..." : "Wczytaj więcej gier"}
                    </button>
                )}
            </div>
        </>
    );
}

export default Home;