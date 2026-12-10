import { useState, useEffect } from "react";
import { getGames, getGenres } from "../services/api";

function useGames(search = "", genre = "") {
    const [games, setGames] = useState([]);
    const [genres, setGenres] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchGames = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getGames(search, genre);
                setGames(data);
            } catch (error) {
                setError("Nie udało się pobrać gier.");
                setGames([]);
            } finally {
                setLoading(false);
            }
        };

        fetchGames();
    }, [search, genre]);

    useEffect(() => {
        const fetchGenres = async () => {
            try {
                const data = await getGenres();
                setGenres(data);
            } catch (error) {
                console.log("Błąd pobierania gatunków:", error);
            }
        };

        fetchGenres();
    }, []);

    return { games, genres, loading, error };
}

export default useGames;