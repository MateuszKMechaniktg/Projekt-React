import { createContext, useContext, useReducer, useEffect } from "react";

const FavoritesContext = createContext();

const initialState = {
    favorites: JSON.parse(localStorage.getItem("favorites") || "[]")
};

function favoritesReducer(state, action) {
    switch (action.type) {
        case "ADD":
            return {
                ...state,
                favorites: [...state.favorites, action.payload],
            };

        case "REMOVE":
            return {
                ...state,
                favorites: state.favorites.filter(
                    (game) => game.id !== action.payload
                ),
            };

        default:
            return state;
    }
}

export function FavoritesProvider({ children }) {
    const [state, dispatch] = useReducer(favoritesReducer, initialState);

    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(state.favorites));
    }, [state.favorites]);

    const addFavorite = (game) => {
        if (!state.favorites.some((item) => item.id === game.id)) {
            dispatch({ type: "ADD", payload: game });
        }
    };

    const removeFavorite = (id) => {
        dispatch({ type: "REMOVE", payload: id });
    };

    return (
        <FavoritesContext.Provider
            value={{ favorites: state.favorites, addFavorite, removeFavorite }}
        >
            {children}
        </FavoritesContext.Provider>
    );
}

export function useFavorites() {
    return useContext(FavoritesContext);
}