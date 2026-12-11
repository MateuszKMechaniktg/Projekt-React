import { useState, useEffect } from "react";
import { getGames, getGenres, getTags } from "../services/api";

function useGames(search = "", genre = "", tag = "", ordering = "-added") {
    const [games, setGames] = useState([]);
    const [genres, setGenres] = useState([]);
    const [tags, setTags] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [error, setError] = useState("");
    const [page, setPage] = useState(1);

    useEffect(() => {
        const fetchGames = async () => {
            try {
                setLoading(true);
                setError("");
                setPage(1);
                setHasMore(true);
                const data = await getGames(search, genre, tag, 1, ordering);

                setGames(data.games);
                setHasMore(Boolean(data.next));
            } catch (error) {
                setError("Nie udało się pobrać gier.");
                setGames([]);
            } finally {
                setLoading(false);
            }
        };

        fetchGames();
    }, [search, genre, tag, ordering]);

    const loadMore = async () => {
        if (loadingMore || !hasMore || loading) return;

        try {
            setLoadingMore(true);

            const nextPage = page + 1;
            const data = await getGames(search, genre, tag, nextPage, ordering);

            setGames(prevGames => [
                ...prevGames,
                ...data.games
            ]);

            setPage(nextPage);
            setHasMore(Boolean(data.next));
        } catch (error) {
            setError("Nie udało się pobrać kolejnych gier.");
        } finally {
            setLoadingMore(false);
        }
    };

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

    return { games, genres, tags, loading, error, loadingMore, hasMore, loadMore };
}

export default useGames;