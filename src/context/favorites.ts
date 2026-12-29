import { createContext, useContext } from "react";

export interface FavoritesContextValue {
    favorites: string[];
    isFavorite: (roomId: string) => boolean;
    toggleFavorite: (roomId: string) => void;
    clearFavorites: () => void;
}

export const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function useFavorites(): FavoritesContextValue {
    const ctx = useContext(FavoritesContext);
    if (!ctx) throw new Error("useFavorites must be used inside <FavoritesProvider>");
    return ctx;
}
