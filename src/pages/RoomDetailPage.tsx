import { Link, useParams } from "react-router";
import { BookingForm } from "../components/BookingForm";
import { FavoriteButton } from "../components/FavoriteButton";
import { Gallery } from "../components/Gallery";
import { Icon } from "../components/Icon";
import { Rating } from "../components/Rating";
import { RoomCard } from "../components/RoomCard";
import { Seo } from "../components/Seo";
import { getRoomBySlug, rooms } from "../data/rooms";
import { capitalize, formatPrice } from "../lib/format";
import NotFoundPage from "./NotFoundPage";
import styles from "./RoomDetailPage.module.css";

export default function RoomDetailPage() {
    const { slug = "" } = useParams();
    const room = getRoomBySlug(slug);

    if (!room)
        return <NotFoundPage message="We couldn't find that room. It may have been renamed." />;

    const similar = rooms
        .filter(
            (r) =>
                r.id !== room.id &&
                (r.type === room.type || Math.abs(r.pricePerNight - room.pricePerNight) <= 60),
        )
        .slice(0, 3);

    const facts = [
        { label: "Room type", value: capitalize(room.type) },
        { label: "Size", value: `${room.size} m²` },
        { label: "Sleeps", value: `Up to ${room.capacity}` },
        { label: "Beds", value: room.beds },
        { label: "View", value: capitalize(room.view) },
        { label: "Breakfast", value: room.breakfastIncluded ? "Included" : "Available to add" },
        { label: "Pets", value: room.petsAllowed ? "Welcome" : "Not allowed" },
    ];

    return (
        <>
            <Seo
                title={room.name}
                description={`${room.summary} From ${formatPrice(room.pricePerNight)} per night at Coralwood Hotel.`}
            />
            <div className={`container ${styles.page}`}>
                <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
                    <ol>
                        <li>
                            <Link to="/">Home</Link>
                        </li>
                        <li>
                            <Link to="/rooms">Rooms</Link>
                        </li>
                        <li aria-current="page">{room.name}</li>
                    </ol>
                </nav>

                <header className={styles.header}>
                    <div>
                        <span className="eyebrow">{capitalize(room.type)} room</span>
                        <h1 className={styles.title}>{room.name}</h1>
                        <div className={styles.meta}>
                            <Rating value={room.rating} count={room.reviewCount} />
                            <span>
                                <Icon name="eye" size={16} /> {capitalize(room.view)} view
                            </span>
                        </div>
                    </div>
                    <FavoriteButton roomId={room.id} roomName={room.name} variant="inline" />
                </header>

                <div className={styles.layout}>
                    <div className={styles.main}>
                        <Gallery images={room.images} title={room.name} />

                        <section aria-labelledby="about-heading" className={styles.section}>
                            <h2 id="about-heading">About this room</h2>
                            <p className={styles.lead}>{room.summary}</p>
                            <p>{room.description}</p>
                        </section>

                        <section aria-labelledby="facts-heading" className={styles.section}>
                            <h2 id="facts-heading">Room details</h2>
                            <dl className={styles.facts}>
                                {facts.map((fact) => (
                                    <div key={fact.label}>
                                        <dt>{fact.label}</dt>
                                        <dd>{fact.value}</dd>
                                    </div>
                                ))}
                            </dl>
                        </section>

                        <section aria-labelledby="amenities-heading" className={styles.section}>
                            <h2 id="amenities-heading">What's included</h2>
                            <ul className={styles.amenities}>
                                {room.amenities.map((item) => (
                                    <li key={item}>
                                        <Icon name="check" size={18} /> {item}
                                    </li>
                                ))}
                            </ul>
                        </section>
                    </div>

                    <aside className={styles.aside}>
                        <BookingForm key={room.id} room={room} />
                    </aside>
                </div>

                {similar.length > 0 && (
                    <section aria-labelledby="similar-heading" className={styles.similar}>
                        <h2 id="similar-heading">You might also like</h2>
                        <div className={styles.similarGrid}>
                            {similar.map((r) => (
                                <RoomCard key={r.id} room={r} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </>
    );
}
