import { useState, useEffect } from "react";
import { getGames } from "../services/api";

function useGames(search = "") {
    const [games, setGames] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchGames = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getGames(search);

                setGames(data);
            } catch (error) {
                setError("Nie udało się pobrać gier.");
                setGames([]);
            } finally {
                setLoading(false);
            }
        };

        fetchGames();
    }, [search]);

    return { games, loading, error };
}

export default useGames;