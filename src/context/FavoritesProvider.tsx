import { useCallback, useMemo, type ReactNode } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { FavoritesContext } from "./favorites";

const EMPTY: string[] = [];

export function FavoritesProvider({ children }: { children: ReactNode }) {
    const [favorites, setFavorites] = useLocalStorage<string[]>("coralwood:favorites", EMPTY);

    const toggleFavorite = useCallback(
        (roomId: string) =>
            setFavorites((prev) =>
                prev.includes(roomId) ? prev.filter((id) => id !== roomId) : [...prev, roomId],
            ),
        [setFavorites],
    );

    const value = useMemo(
        () => ({
            favorites,
            isFavorite: (roomId: string) => favorites.includes(roomId),
            toggleFavorite,
            clearFavorites: () => setFavorites([]),
        }),
        [favorites, toggleFavorite, setFavorites],
    );

    return <FavoritesContext value={value}>{children}</FavoritesContext>;
}
