import { useState, useEffect } from "react";
import { getGames, getGenres, getTags } from "../services/api";

function useGames(search = "", genre = "", tag = "") {
    const [games, setGames] = useState([]);
    const [genres, setGenres] = useState([]);
    const [tags, setTags] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    useEffect(() => {
        const fetchGames = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getGames(search, genre, tag);
                setGames(data);
            } catch (error) {
                setError("Nie udało się pobrać gier.");
                setGames([]);
            } finally {
                setLoading(false);
            }
        };

        fetchGames();
    }, [search, genre, tag]);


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


    useEffect(() => {
        const fetchTags = async () => {
            try {
                const data = await getTags();
                setTags(data);
            } catch (error) {
                console.log("Błąd pobierania tagów:", error);
            }
        };

        fetchTags();
    }, []);

    return { games, genres, tags, loading, error };
}

export default useGames;