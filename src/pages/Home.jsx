import Navbar from "../components/Navbar";
import useGames from "../hooks/useGames";
import GameList from "../components/GameList";
import Footer from "../components/Footer";
import "../styles/header.css";

function Home() {
    const { games, loading, error } = useGames();

    return (
        <>
            <Navbar />
            <div className="container">
                <header>
                    <h1>Witaj w GameFinder!</h1>
                    <p>Odkrywaj gry i znajdź swój następny ulubiony tytuł.</p>
                </header>

                <h2>Popularne gry</h2>

                {loading &&
                    <p className="loader">
                        Ładowanie gier...
                    </p>
                }

                {error && <p>{error}</p>}

                {!loading && !error && games.length === 0 && (
                    <p>Nie znaleziono gier.</p>
                )}

                {!loading && !error && (
                    <GameList games={games} />
                )}
            </div>
            <Footer />
        </>
    );
}

export default Home;