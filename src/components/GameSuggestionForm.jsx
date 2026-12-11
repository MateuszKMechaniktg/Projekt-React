import { useState } from "react";
import { createGameSuggestion } from "../services/api";
import "../styles/suggestion.css";
import "../styles/form.css";

function GameSuggestionForm() {
    const [title, setTitle] = useState("");
    const [reason, setReason] = useState("");
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = {};
        const cleanTitle = title.trim();
        const cleanReason = reason.trim();

        if (cleanTitle.length < 2) newErrors.title = "Podaj nazwę gry (co najmniej 2 znaki).";
        if (!cleanReason) newErrors.reason = "Napisz, dlaczego warto dodać tę grę (co najmniej 10 znaków).";

        setErrors(newErrors);
        setMessage("");
        if (Object.keys(newErrors).length > 0) return;

        try {
            setLoading(true);
            await createGameSuggestion({ title: cleanTitle, reason: cleanReason });
            setMessage("Dziękujemy! Propozycja została wysłana (tryb demonstracyjny).");
            setTitle("");
            setReason("");
        } catch (error) {
            setMessage("Nie udało się wysłać propozycji. Spróbuj ponownie.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="suggestion-section">
            <h2>Zaproponuj grę</h2>
            <p className="suggestion-description">Brakuje Ci jakiegoś tytułu? Wyślij propozycję do sprawdzenia.</p>
            <form className="suggestion-form" onSubmit={handleSubmit} noValidate>
                <div className="suggestion-field">
                    <label htmlFor="game-title">Nazwa gry</label>
                    <input id="game-title" type="text" value={title} maxLength={80}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Np. The Witcher 3"
                    />
                    {errors.title && <p className="field-error">{errors.title}</p>}
                </div>
                <div className="suggestion-field">
                    <label htmlFor="game-reason">Dlaczego warto dodać tę grę?</label>
                    <textarea id="game-reason" value={reason} maxLength={300} rows={5}
                        onChange={(e) => setReason(e.target.value)}
                        placeholder="Napisz krótkie uzasadnienie (10–300 znaków)."
                    />
                    {errors.reason && <p className="field-error">{errors.reason}</p>}
                </div>
                <button type="submit" disabled={loading}>{loading ? "Wysyłanie..." : "Wyślij propozycję"}</button>
            </form>
            {message && <p className="suggestion-message" role="status">{message}</p>}
            <p className="suggestion-note">Formularz demonstracyjny korzysta z JSONPlaceholder. Wysłane dane nie są trwale zapisywane i nie dodają gry do katalogu RAWG.</p>
        </section>
    );
}

export default GameSuggestionForm;
