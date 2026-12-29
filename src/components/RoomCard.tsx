import { Link } from "react-router";
import { capitalize, formatPrice } from "../lib/format";
import type { Room } from "../types/room";
import { FavoriteButton } from "./FavoriteButton";
import { Icon } from "./Icon";
import { Rating } from "./Rating";
import { ResponsiveImage } from "./ResponsiveImage";
import styles from "./RoomCard.module.css";

export function RoomCard({ room, headingLevel = 3 }: { room: Room; headingLevel?: 2 | 3 }) {
    const Heading = `h${headingLevel}` as const;
    const cover = room.images[0];

    return (
        <article className={styles.card}>
            <div className={styles.media}>
                {cover && (
                    <ResponsiveImage
                        src={cover.src}
                        alt={cover.alt}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                        className={styles.image}
                    />
                )}
                <span className={styles.type}>{capitalize(room.type)}</span>
                <FavoriteButton roomId={room.id} roomName={room.name} />
            </div>
            <div className={styles.body}>
                <div className={styles.titleRow}>
                    <Heading className={styles.title}>
                        <Link to={`/rooms/${room.slug}`} className={styles.link}>
                            {room.name}
                        </Link>
                    </Heading>
                    <Rating value={room.rating} />
                </div>
                <p className={styles.summary}>{room.summary}</p>
                <ul className={styles.facts} aria-label="Room details">
                    <li>
                        <Icon name="users" size={16} /> Up to {room.capacity}
                    </li>
                    <li>
                        <Icon name="size" size={16} /> {room.size} m²
                    </li>
                    {room.breakfastIncluded && (
                        <li>
                            <Icon name="coffee" size={16} /> Breakfast
                        </li>
                    )}
                    {room.petsAllowed && (
                        <li>
                            <Icon name="paw" size={16} /> Pets
                        </li>
                    )}
                </ul>
                <p className={styles.price}>
                    <strong>{formatPrice(room.pricePerNight)}</strong>
                    <span className="muted"> / night</span>
                </p>
            </div>
        </article>
    );
}
