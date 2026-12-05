import Navbar from "./components/Navbar";
import useGames from "./hooks/useGames";

function App() {
    const { games, loading, error } = useGames();

    if (loading) {
        return <p>Ładowanie gier...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <><Navbar />
            <div>
                {games.map((game) => (
                    <div key={game.id} style={{ marginTop: "20px" }}>
                        <h2>{game.name}</h2>
                        <p style={{ color: "gray" }}>Rating: {game.rating}</p>
                        <p style={{ color: "gray" }}>Data premiery: {game.released}</p>
                        <img src={game.background_image} alt={game.name} width="200" />
                    </div>
                ))}
            </div>
        </>
    );
}

export default App;