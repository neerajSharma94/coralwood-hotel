import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { Icon } from "../components/Icon";
import { RoomCard } from "../components/RoomCard";
import { RoomFilters } from "../components/RoomFilters";
import { Seo } from "../components/Seo";
import { rooms } from "../data/rooms";
import {
    applyFilters,
    countActiveFilters,
    DEFAULT_FILTERS,
    getPriceBounds,
    parseFilters,
    serializeFilters,
    SORT_OPTIONS,
    type RoomFilters as Filters,
    type SortKey,
} from "../lib/filters";
import { pluralize } from "../lib/format";
import styles from "./RoomsPage.module.css";

const priceBounds = getPriceBounds(rooms);
const maxCapacity = Math.max(...rooms.map((room) => room.capacity));

export default function RoomsPage() {
    const [searchParams, setSearchParams] = useSearchParams();
    const filters = useMemo(() => parseFilters(searchParams), [searchParams]);
    const results = useMemo(() => applyFilters(rooms, filters), [filters]);
    const [filtersOpen, setFiltersOpen] = useState(false);
    const [copied, setCopied] = useState(false);
    const activeCount = countActiveFilters(filters);

    const setFilters = (next: Filters) =>
        setSearchParams(serializeFilters(next), { replace: true });
    const updateFilters = (patch: Partial<Filters>) => setFilters({ ...filters, ...patch });
    const resetFilters = () => setFilters({ ...DEFAULT_FILTERS, sort: filters.sort });

    const copyLink = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
        } catch {
            // Clipboard can be unavailable (e.g. insecure context); fail quietly.
        }
    };

    return (
        <>
            <Seo
                title="Rooms & suites"
                description="Compare every room at Coralwood Hotel. Filter by type, price, size, guests, breakfast and pet-friendly rooms."
            />
            <section className={styles.banner}>
                <div className="container">
                    <span className="eyebrow">Rooms & suites</span>
                    <h1>Find your room</h1>
                    <p className="muted">
                        {rooms.length} rooms, from cosy singles to a cliff-top suite. Filters update
                        the link, so you can share your search.
                    </p>
                </div>
            </section>

            <div className={`container ${styles.layout}`}>
                <aside className={`${styles.sidebar} ${filtersOpen ? styles.sidebarOpen : ""}`}>
                    <RoomFilters
                        filters={filters}
                        priceBounds={priceBounds}
                        maxCapacity={maxCapacity}
                        onChange={updateFilters}
                        onReset={resetFilters}
                    />
                </aside>

                <section aria-labelledby="results-heading" className={styles.results}>
                    <div className={styles.toolbar}>
                        <h2 id="results-heading" className={styles.count} aria-live="polite">
                            {pluralize(results.length, "room")} available
                        </h2>
                        <div className={styles.tools}>
                            <button
                                type="button"
                                className={`btn btn-ghost ${styles.filterToggle}`}
                                aria-expanded={filtersOpen}
                                onClick={() => setFiltersOpen((open) => !open)}
                            >
                                <Icon name="filter" size={18} />
                                Filters{activeCount > 0 ? ` (${activeCount})` : ""}
                            </button>
                            <label className={styles.sort}>
                                <span className="visually-hidden">Sort rooms</span>
                                <select
                                    value={filters.sort}
                                    onChange={(e) =>
                                        updateFilters({ sort: e.target.value as SortKey })
                                    }
                                >
                                    {Object.entries(SORT_OPTIONS).map(([value, label]) => (
                                        <option key={value} value={value}>
                                            {label}
                                        </option>
                                    ))}
                                </select>
                            </label>
                            <button type="button" className="btn btn-ghost" onClick={copyLink}>
                                <Icon name={copied ? "check" : "share"} size={18} />
                                {copied ? "Link copied" : "Share search"}
                            </button>
                        </div>
                    </div>

                    {results.length > 0 ? (
                        <div className={styles.grid}>
                            {results.map((room) => (
                                <RoomCard key={room.id} room={room} />
                            ))}
                        </div>
                    ) : (
                        <div className={styles.empty}>
                            <Icon name="bed" size={40} />
                            <h3>No rooms match those filters</h3>
                            <p className="muted">Try a higher budget or fewer extras.</p>
                            <button
                                type="button"
                                className="btn btn-primary"
                                onClick={resetFilters}
                            >
                                Clear filters
                            </button>
                        </div>
                    )}
                </section>
            </div>
        </>
    );
}
