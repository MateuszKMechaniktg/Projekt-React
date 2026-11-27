import { useEffect, useState } from "react";
import { getGames } from "./services/api";

function App() {
    const [games, setGames] = useState([]);

    useEffect(() => {
        getGames()
            .then((games) => {
                setGames(games);
            })
            .catch((error) => {
                console.log("Błąd API:", error);
            });
    }, []);

    return (
        <div>
            <h1>GameFinder</h1>
            <div>
              {games.map((game) => (
                    <div key={game.id} style={{ marginTop: "20px" }}>
                        <h2>{game.name}</h2>
                        <p>Rating: {game.rating}</p>
                        <p>Data premiery: {game.released}</p>
                        <img src={game.background_image} width="200" />
                    </div>
              ))}
            </div>
        </div>
    );
}

export default App;