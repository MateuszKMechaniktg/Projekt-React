import { useState, useEffect } from "react";
import { getGameDetails } from "../services/api";

function useGameDetails(id) {
    const [game, setGame] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchGame = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getGameDetails(id);
                setGame(data);
            } catch (error) {
                setError("Nie udało się pobrać szczegółów gry.");
                setGame(null);
            } finally {
                setLoading(false);
            }
        };

        fetchGame();
    }, [id]);

    return { game, loading, error };
}

export default useGameDetails;