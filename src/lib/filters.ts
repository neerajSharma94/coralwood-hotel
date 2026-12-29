import { ROOM_TYPES, type Room, type RoomType } from "../types/room";

export const SORT_OPTIONS = {
    recommended: "Recommended",
    "price-asc": "Price: low to high",
    "price-desc": "Price: high to low",
    rating: "Top rated",
    size: "Largest first",
} as const;

export type SortKey = keyof typeof SORT_OPTIONS;

export interface RoomFilters {
    type: RoomType | "all";
    maxPrice: number | null;
    guests: number;
    minSize: number;
    pets: boolean;
    breakfast: boolean;
    sort: SortKey;
}

export const DEFAULT_FILTERS: RoomFilters = {
    type: "all",
    maxPrice: null,
    guests: 1,
    minSize: 0,
    pets: false,
    breakfast: false,
    sort: "recommended",
};

function toPositiveInt(value: string | null): number | null {
    if (value === null || value.trim() === "") return null;
    const n = Number(value);
    return Number.isInteger(n) && n >= 0 ? n : null;
}

const isRoomType = (v: string | null): v is RoomType => ROOM_TYPES.includes(v as RoomType);
const isSortKey = (v: string | null): v is SortKey => v !== null && v in SORT_OPTIONS;

/** Reads filters from the URL. Invalid or missing values fall back to defaults. */
export function parseFilters(params: URLSearchParams): RoomFilters {
    const type = params.get("type");
    const sort = params.get("sort");
    return {
        type: isRoomType(type) ? type : DEFAULT_FILTERS.type,
        maxPrice: toPositiveInt(params.get("maxPrice")),
        guests: Math.max(1, toPositiveInt(params.get("guests")) ?? DEFAULT_FILTERS.guests),
        minSize: toPositiveInt(params.get("minSize")) ?? DEFAULT_FILTERS.minSize,
        pets: params.get("pets") === "1",
        breakfast: params.get("breakfast") === "1",
        sort: isSortKey(sort) ? sort : DEFAULT_FILTERS.sort,
    };
}

/** Writes filters to URL params, leaving out defaults so shared links stay short. */
export function serializeFilters(filters: RoomFilters): URLSearchParams {
    const params = new URLSearchParams();
    if (filters.type !== "all") params.set("type", filters.type);
    if (filters.maxPrice !== null) params.set("maxPrice", String(filters.maxPrice));
    if (filters.guests > 1) params.set("guests", String(filters.guests));
    if (filters.minSize > 0) params.set("minSize", String(filters.minSize));
    if (filters.pets) params.set("pets", "1");
    if (filters.breakfast) params.set("breakfast", "1");
    if (filters.sort !== "recommended") params.set("sort", filters.sort);
    return params;
}

export function filterRooms(rooms: readonly Room[], filters: RoomFilters): Room[] {
    return rooms.filter(
        (room) =>
            (filters.type === "all" || room.type === filters.type) &&
            (filters.maxPrice === null || room.pricePerNight <= filters.maxPrice) &&
            room.capacity >= filters.guests &&
            room.size >= filters.minSize &&
            (!filters.pets || room.petsAllowed) &&
            (!filters.breakfast || room.breakfastIncluded),
    );
}

export function sortRooms(rooms: readonly Room[], sort: SortKey): Room[] {
    const sorted = [...rooms];
    switch (sort) {
        case "price-asc":
            return sorted.sort((a, b) => a.pricePerNight - b.pricePerNight);
        case "price-desc":
            return sorted.sort((a, b) => b.pricePerNight - a.pricePerNight);
        case "rating":
            return sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        case "size":
            return sorted.sort((a, b) => b.size - a.size);
        case "recommended":
            // Featured rooms first, otherwise keep the curated order.
            return sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
}

export function applyFilters(rooms: readonly Room[], filters: RoomFilters): Room[] {
    return sortRooms(filterRooms(rooms, filters), filters.sort);
}

const FILTER_KEYS = ["type", "maxPrice", "guests", "minSize", "pets", "breakfast"] as const;

/** Number of filters (not counting sort order) that differ from the defaults. */
export function countActiveFilters(filters: RoomFilters): number {
    return FILTER_KEYS.filter((key) => filters[key] !== DEFAULT_FILTERS[key]).length;
}

export function getPriceBounds(rooms: readonly Room[]): { min: number; max: number } {
    const prices = rooms.map((r) => r.pricePerNight);
    return { min: Math.min(...prices), max: Math.max(...prices) };
}
