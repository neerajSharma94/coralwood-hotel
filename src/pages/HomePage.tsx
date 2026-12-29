import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { Icon } from "../components/Icon";
import { RoomCard } from "../components/RoomCard";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { Seo } from "../components/Seo";
import { amenities, highlights, nearby } from "../data/amenities";
import { PHOTOS, unsplash, unsplashSrcSet } from "../data/images";
import { rooms } from "../data/rooms";
import { DEFAULT_FILTERS, serializeFilters } from "../lib/filters";
import { capitalize, formatPrice } from "../lib/format";
import { ROOM_TYPES, type RoomType } from "../types/room";
import styles from "./HomePage.module.css";

const featuredRooms = rooms.filter((room) => room.featured).slice(0, 3);
const lowestPrice = Math.min(...rooms.map((room) => room.pricePerNight));

export default function HomePage() {
    return (
        <>
            <Seo description="Coralwood Hotel is a small seaside hotel with sea-view rooms, an infinity pool, a spa and a private beach. Browse rooms and request a stay." />
            <Hero />
            <Highlights />
            <section className="section" aria-labelledby="featured-heading">
                <div className="container">
                    <div className="section-header">
                        <span className="eyebrow">Stay with us</span>
                        <h2 id="featured-heading">Guest favourites</h2>
                        <p className="muted">
                            Our most loved rooms, picked from thousands of guest reviews.
                        </p>
                    </div>
                    <div className={styles.roomGrid}>
                        {featuredRooms.map((room) => (
                            <RoomCard key={room.id} room={room} />
                        ))}
                    </div>
                    <div className={styles.center}>
                        <Link to="/rooms" className="btn btn-outline">
                            See all {rooms.length} rooms
                        </Link>
                    </div>
                </div>
            </section>
            <Amenities />
            <Location />
        </>
    );
}

function Hero() {
    const navigate = useNavigate();
    const [type, setType] = useState<RoomType | "all">("all");
    const [guests, setGuests] = useState(2);

    const onSearch = (event: FormEvent) => {
        event.preventDefault();
        const params = serializeFilters({ ...DEFAULT_FILTERS, type, guests });
        const query = params.toString();
        void navigate(`/rooms${query ? `?${query}` : ""}`);
    };

    return (
        <section className={styles.hero} aria-labelledby="hero-heading">
            <img
                className={styles.heroImage}
                src={unsplash(PHOTOS.hero, 1600)}
                srcSet={unsplashSrcSet(PHOTOS.hero, [800, 1200, 1600, 2400])}
                sizes="100vw"
                alt=""
                fetchPriority="high"
            />
            <div className={styles.heroOverlay} />
            <div className={`container ${styles.heroContent}`}>
                <span className={styles.heroEyebrow}>Coralwood Bay · Est. 2009</span>
                <h1 id="hero-heading" className={styles.heroTitle}>
                    Where the ocean sets the pace
                </h1>
                <p className={styles.heroText}>
                    Twelve light-filled rooms and suites above a quiet bay. Rooms from{" "}
                    {formatPrice(lowestPrice)} a night.
                </p>
                <form className={styles.search} onSubmit={onSearch} aria-label="Find a room">
                    <label className={styles.searchField}>
                        <span>Room type</span>
                        <select
                            value={type}
                            onChange={(e) => setType(e.target.value as RoomType | "all")}
                        >
                            <option value="all">Any room</option>
                            {ROOM_TYPES.map((t) => (
                                <option key={t} value={t}>
                                    {capitalize(t)}
                                </option>
                            ))}
                        </select>
                    </label>
                    <label className={styles.searchField}>
                        <span>Guests</span>
                        <select value={guests} onChange={(e) => setGuests(Number(e.target.value))}>
                            {[1, 2, 3, 4, 5].map((n) => (
                                <option key={n} value={n}>
                                    {n} {n === 1 ? "guest" : "guests"}
                                </option>
                            ))}
                        </select>
                    </label>
                    <button type="submit" className="btn btn-primary">
                        Check rooms
                    </button>
                </form>
            </div>
        </section>
    );
}

function Highlights() {
    return (
        <section className={styles.highlights} aria-label="Hotel highlights">
            <div className={`container ${styles.highlightGrid}`}>
                {highlights.map((item) => (
                    <div key={item.label} className={styles.highlight}>
                        <strong>{item.value}</strong>
                        <span>{item.label}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}

function Amenities() {
    return (
        <section className={`section ${styles.amenities}`} aria-labelledby="amenities-heading">
            <div className="container">
                <div className="section-header">
                    <span className="eyebrow">On site</span>
                    <h2 id="amenities-heading">Everything for a slow holiday</h2>
                    <p className="muted">
                        Spend the day by the pool, at the spa or on the beach, then finish with
                        dinner over the water.
                    </p>
                </div>
                <ul className={styles.amenityGrid}>
                    {amenities.map((amenity) => (
                        <li key={amenity.title} className={styles.amenity}>
                            <ResponsiveImage
                                src={amenity.image}
                                alt={amenity.alt}
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                            />
                            <div className={styles.amenityBody}>
                                <h3>{amenity.title}</h3>
                                <p>{amenity.description}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}

function Location() {
    return (
        <section className="section" aria-labelledby="location-heading">
            <div className={`container ${styles.location}`}>
                <div className={styles.locationImage}>
                    <ResponsiveImage
                        src={unsplash(PHOTOS.exterior)}
                        alt="Coralwood Hotel's wooden main lodge beside the pool at dusk"
                        sizes="(max-width: 900px) 100vw, 560px"
                    />
                </div>
                <div>
                    <span className="eyebrow">Getting here</span>
                    <h2 id="location-heading">On the quiet side of the bay</h2>
                    <p className="muted">
                        We're at the end of Lighthouse Road, far enough from town to hear the waves
                        and close enough to walk in for dinner. We can arrange airport transfers.
                    </p>
                    <ul className={styles.nearby}>
                        {nearby.map((item) => (
                            <li key={item.place}>
                                <Icon name="pin" size={18} />
                                <span>{item.place}</span>
                                <span className="muted">{item.distance}</span>
                            </li>
                        ))}
                    </ul>
                    <Link to="/rooms" className="btn btn-primary">
                        Find your room
                    </Link>
                </div>
            </div>
        </section>
    );
}
