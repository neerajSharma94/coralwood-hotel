import styles from "./Rating.module.css";
import { Icon } from "./Icon";

export function Rating({ value, count }: { value: number; count?: number }) {
    return (
        <span className={styles.rating}>
            <Icon name="star" size={16} filled className={styles.star} />
            <span>
                <strong>{value.toFixed(1)}</strong>
                <span className="visually-hidden"> out of 5</span>
                {count !== undefined && <span className={styles.count}> ({count} reviews)</span>}
            </span>
        </span>
    );
}
