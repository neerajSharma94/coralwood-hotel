import { Link } from "react-router";
import { Icon } from "../components/Icon";
import { RoomCard } from "../components/RoomCard";
import { Seo } from "../components/Seo";
import { useFavorites } from "../context/favorites";
import { rooms } from "../data/rooms";
import { capitalize, formatPrice } from "../lib/format";
import type { Room } from "../types/room";
import styles from "./SavedPage.module.css";

const yesNo = (value: boolean) => (value ? "Yes" : "No");

const COMPARE_ROWS: { label: string; render: (room: Room) => string }[] = [
    { label: "Price / night", render: (r) => formatPrice(r.pricePerNight) },
    { label: "Type", render: (r) => capitalize(r.type) },
    { label: "Size", render: (r) => `${r.size} m²` },
    { label: "Sleeps", render: (r) => String(r.capacity) },
    { label: "Beds", render: (r) => r.beds },
    { label: "View", render: (r) => capitalize(r.view) },
    { label: "Breakfast", render: (r) => yesNo(r.breakfastIncluded) },
    { label: "Pets", render: (r) => yesNo(r.petsAllowed) },
    { label: "Rating", render: (r) => `${r.rating.toFixed(1)} (${r.reviewCount})` },
];

export default function SavedPage() {
    const { favorites, clearFavorites } = useFavorites();
    const saved = rooms.filter((room) => favorites.includes(room.id));

    return (
        <div className={`container ${styles.page}`}>
            <Seo
                title="Saved rooms"
                description="Rooms you've saved at Coralwood Hotel, side by side."
            />
            <header className={styles.header}>
                <div>
                    <span className="eyebrow">Your shortlist</span>
                    <h1>Saved rooms</h1>
                    <p className="muted">
                        Saved on this device, so they'll still be here next time.
                    </p>
                </div>
                {saved.length > 0 && (
                    <button type="button" className="btn btn-ghost" onClick={clearFavorites}>
                        Clear all
                    </button>
                )}
            </header>

            {saved.length === 0 ? (
                <div className={styles.empty}>
                    <Icon name="heart" size={40} />
                    <h2>No saved rooms yet</h2>
                    <p className="muted">Tap the heart on any room to add it to your shortlist.</p>
                    <Link to="/rooms" className="btn btn-primary">
                        Browse rooms
                    </Link>
                </div>
            ) : (
                <>
                    <div className={styles.grid}>
                        {saved.map((room) => (
                            <RoomCard key={room.id} room={room} headingLevel={2} />
                        ))}
                    </div>

                    {saved.length > 1 && (
                        <section aria-labelledby="compare-heading" className={styles.compare}>
                            <h2 id="compare-heading">Compare side by side</h2>
                            <div
                                className={styles.tableWrap}
                                tabIndex={0}
                                aria-label="Comparison table, scrolls horizontally"
                            >
                                <table className={styles.table}>
                                    <thead>
                                        <tr>
                                            <th scope="col">
                                                <span className="visually-hidden">Feature</span>
                                            </th>
                                            {saved.map((room) => (
                                                <th key={room.id} scope="col">
                                                    <Link to={`/rooms/${room.slug}`}>
                                                        {room.name}
                                                    </Link>
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {COMPARE_ROWS.map((row) => (
                                            <tr key={row.label}>
                                                <th scope="row">{row.label}</th>
                                                {saved.map((room) => (
                                                    <td key={room.id}>{row.render(room)}</td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </section>
                    )}
                </>
            )}
        </div>
    );
}
