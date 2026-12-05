import Navbar from "./components/Navbar";
import useGames from "./hooks/useGames";
import GameList from "./components/GameList";
import Footer from "./components/Footer";

function App() {
    const { games, loading, error } = useGames();

    if (loading) {
        return <p>Ładowanie gier...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <>
            <Navbar />
            <GameList games={games} />
            <Footer />
        </>
    );
}

export default App;