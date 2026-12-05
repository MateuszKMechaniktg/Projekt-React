
import { useState, useEffect } from "react";
import { getGames } from "../services/api";

function useGames() {
    const [games, setGames] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchGames = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getGames();

                setGames(data);
            } catch (error) {
                setError("Nie udało się pobrać gier.");
            } finally {
                setLoading(false);
            }
        };

        fetchGames();
    }, []);

    return { games, loading, error };
}

export default useGames;
