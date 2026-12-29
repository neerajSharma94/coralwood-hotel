import { useId } from "react";
import { capitalize, formatPrice } from "../lib/format";
import { countActiveFilters, type RoomFilters as Filters } from "../lib/filters";
import { ROOM_TYPES } from "../types/room";
import styles from "./RoomFilters.module.css";

interface RoomFiltersProps {
    filters: Filters;
    priceBounds: { min: number; max: number };
    maxCapacity: number;
    onChange: (patch: Partial<Filters>) => void;
    onReset: () => void;
}

const SIZE_OPTIONS = [0, 20, 30, 45, 60];

export function RoomFilters({
    filters,
    priceBounds,
    maxCapacity,
    onChange,
    onReset,
}: RoomFiltersProps) {
    const id = useId();
    const priceValue = filters.maxPrice ?? priceBounds.max;
    const active = countActiveFilters(filters);

    return (
        <form
            className={styles.panel}
            aria-label="Filter rooms"
            onSubmit={(event) => event.preventDefault()}
        >
            <div className={styles.header}>
                <h2 className={styles.title}>Filters</h2>
                <button
                    type="button"
                    className={styles.reset}
                    onClick={onReset}
                    disabled={active === 0}
                >
                    Reset{active > 0 ? ` (${active})` : ""}
                </button>
            </div>

            <fieldset className={styles.group}>
                <legend className={styles.label}>Room type</legend>
                <div className={styles.chips}>
                    {(["all", ...ROOM_TYPES] as const).map((type) => (
                        <label key={type} className={styles.chip}>
                            <input
                                type="radio"
                                name={`${id}-type`}
                                value={type}
                                checked={filters.type === type}
                                onChange={() => onChange({ type })}
                            />
                            <span>{type === "all" ? "All" : capitalize(type)}</span>
                        </label>
                    ))}
                </div>
            </fieldset>

            <div className={styles.group}>
                <label htmlFor={`${id}-guests`} className={styles.label}>
                    Guests
                </label>
                <select
                    id={`${id}-guests`}
                    className={styles.select}
                    value={filters.guests}
                    onChange={(e) => onChange({ guests: Number(e.target.value) })}
                >
                    {Array.from({ length: maxCapacity }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n}>
                            {n === 1 ? "1 guest" : `${n}+ guests`}
                        </option>
                    ))}
                </select>
            </div>

            <div className={styles.group}>
                <label htmlFor={`${id}-price`} className={styles.label}>
                    Max price per night
                    <output htmlFor={`${id}-price`} className={styles.output}>
                        {formatPrice(priceValue)}
                    </output>
                </label>
                <input
                    id={`${id}-price`}
                    type="range"
                    className={styles.range}
                    min={priceBounds.min}
                    max={priceBounds.max}
                    step={10}
                    value={priceValue}
                    onChange={(e) => {
                        const value = Number(e.target.value);
                        onChange({ maxPrice: value >= priceBounds.max ? null : value });
                    }}
                />
                <div className={styles.rangeLabels} aria-hidden="true">
                    <span>{formatPrice(priceBounds.min)}</span>
                    <span>{formatPrice(priceBounds.max)}</span>
                </div>
            </div>

            <div className={styles.group}>
                <label htmlFor={`${id}-size`} className={styles.label}>
                    Minimum size
                </label>
                <select
                    id={`${id}-size`}
                    className={styles.select}
                    value={filters.minSize}
                    onChange={(e) => onChange({ minSize: Number(e.target.value) })}
                >
                    {SIZE_OPTIONS.map((size) => (
                        <option key={size} value={size}>
                            {size === 0 ? "Any size" : `${size} m² or more`}
                        </option>
                    ))}
                </select>
            </div>

            <fieldset className={styles.group}>
                <legend className={styles.label}>Extras</legend>
                <label className={styles.toggle}>
                    <input
                        type="checkbox"
                        checked={filters.breakfast}
                        onChange={(e) => onChange({ breakfast: e.target.checked })}
                    />
                    <span>Breakfast included</span>
                </label>
                <label className={styles.toggle}>
                    <input
                        type="checkbox"
                        checked={filters.pets}
                        onChange={(e) => onChange({ pets: e.target.checked })}
                    />
                    <span>Pet friendly</span>
                </label>
            </fieldset>
        </form>
    );
}
