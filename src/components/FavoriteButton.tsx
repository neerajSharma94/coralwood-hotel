import { useFavorites } from "../context/favorites";
import styles from "./FavoriteButton.module.css";
import { Icon } from "./Icon";

interface FavoriteButtonProps {
    roomId: string;
    roomName: string;
    variant?: "floating" | "inline";
}

export function FavoriteButton({ roomId, roomName, variant = "floating" }: FavoriteButtonProps) {
    const { isFavorite, toggleFavorite } = useFavorites();
    const saved = isFavorite(roomId);

    return (
        <button
            type="button"
            className={`${styles.button} ${styles[variant]} ${saved ? styles.saved : ""}`}
            aria-pressed={saved}
            aria-label={saved ? `Remove ${roomName} from saved rooms` : `Save ${roomName}`}
            onClick={(event) => {
                // The button sits inside a card link; don't navigate.
                event.preventDefault();
                event.stopPropagation();
                toggleFavorite(roomId);
            }}
        >
            <Icon name="heart" filled={saved} size={variant === "inline" ? 18 : 20} />
            {variant === "inline" && <span>{saved ? "Saved" : "Save"}</span>}
        </button>
    );
}
