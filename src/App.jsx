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
        <div>
            <h1>GameFinder</h1>
            <div>
                {games.map((game) => (
                    <div key={game.id} style={{ marginTop: "20px" }}>
                        <h2>{game.name}</h2>
                        <p>Rating: {game.rating}</p>
                        <p>Data premiery: {game.released}</p>
                        <img src={game.background_image} alt={game.name} width="200" />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;