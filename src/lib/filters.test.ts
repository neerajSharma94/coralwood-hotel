import { rooms } from "../data/rooms";
import {
    applyFilters,
    countActiveFilters,
    DEFAULT_FILTERS,
    filterRooms,
    getPriceBounds,
    parseFilters,
    serializeFilters,
    sortRooms,
    type RoomFilters,
} from "./filters";

const withFilters = (patch: Partial<RoomFilters>) =>
    filterRooms(rooms, { ...DEFAULT_FILTERS, ...patch });

describe("parseFilters", () => {
    it("returns defaults for an empty query", () => {
        expect(parseFilters(new URLSearchParams())).toEqual(DEFAULT_FILTERS);
    });

    it("reads every supported parameter", () => {
        const params = new URLSearchParams(
            "type=suite&maxPrice=400&guests=3&minSize=45&pets=1&breakfast=1&sort=price-desc",
        );
        expect(parseFilters(params)).toEqual({
            type: "suite",
            maxPrice: 400,
            guests: 3,
            minSize: 45,
            pets: true,
            breakfast: true,
            sort: "price-desc",
        });
    });

    it("ignores invalid values instead of crashing", () => {
        const params = new URLSearchParams(
            "type=castle&maxPrice=abc&guests=-2&minSize=1.5&sort=random",
        );
        expect(parseFilters(params)).toEqual(DEFAULT_FILTERS);
    });
});

describe("serializeFilters", () => {
    it("omits defaults to keep URLs short", () => {
        expect(serializeFilters(DEFAULT_FILTERS).toString()).toBe("");
    });

    it("round-trips through parseFilters", () => {
        const filters: RoomFilters = {
            type: "family",
            maxPrice: 300,
            guests: 4,
            minSize: 30,
            pets: true,
            breakfast: false,
            sort: "rating",
        };
        expect(parseFilters(serializeFilters(filters))).toEqual(filters);
    });
});

describe("filterRooms", () => {
    it("filters by room type", () => {
        const suites = withFilters({ type: "suite" });
        expect(suites.length).toBeGreaterThan(0);
        expect(suites.every((r) => r.type === "suite")).toBe(true);
    });

    it("filters by maximum price, inclusive", () => {
        const result = withFilters({ maxPrice: 159 });
        expect(result.every((r) => r.pricePerNight <= 159)).toBe(true);
        expect(result.some((r) => r.pricePerNight === 159)).toBe(true);
    });

    it("filters by guest capacity and minimum size", () => {
        const result = withFilters({ guests: 4, minSize: 50 });
        expect(result.length).toBeGreaterThan(0);
        expect(result.every((r) => r.capacity >= 4 && r.size >= 50)).toBe(true);
    });

    it("combines pets and breakfast toggles", () => {
        const result = withFilters({ pets: true, breakfast: true });
        expect(result.length).toBeGreaterThan(0);
        expect(result.every((r) => r.petsAllowed && r.breakfastIncluded)).toBe(true);
    });

    it("returns an empty list when nothing matches", () => {
        expect(withFilters({ type: "single", guests: 3 })).toEqual([]);
    });
});

describe("sortRooms", () => {
    it("sorts by price in both directions", () => {
        const asc = sortRooms(rooms, "price-asc").map((r) => r.pricePerNight);
        expect(asc).toEqual([...asc].sort((a, b) => a - b));
        const desc = sortRooms(rooms, "price-desc").map((r) => r.pricePerNight);
        expect(desc).toEqual([...desc].sort((a, b) => b - a));
    });

    it("puts featured rooms first for the recommended order", () => {
        const sorted = sortRooms(rooms, "recommended");
        const firstNonFeatured = sorted.findIndex((r) => !r.featured);
        expect(sorted.slice(firstNonFeatured).some((r) => r.featured)).toBe(false);
    });

    it("does not mutate the input", () => {
        const copy = [...rooms];
        sortRooms(rooms, "size");
        expect(rooms).toEqual(copy);
    });
});

describe("helpers", () => {
    it("applyFilters filters then sorts", () => {
        const result = applyFilters(rooms, {
            ...DEFAULT_FILTERS,
            type: "double",
            sort: "price-asc",
        });
        expect(result.every((r) => r.type === "double")).toBe(true);
        expect(result[0]?.pricePerNight).toBe(Math.min(...result.map((r) => r.pricePerNight)));
    });

    it("counts active filters, ignoring sort order", () => {
        expect(countActiveFilters(DEFAULT_FILTERS)).toBe(0);
        expect(countActiveFilters({ ...DEFAULT_FILTERS, sort: "rating" })).toBe(0);
        expect(countActiveFilters({ ...DEFAULT_FILTERS, type: "suite", pets: true })).toBe(2);
    });

    it("finds the price range", () => {
        expect(getPriceBounds(rooms)).toEqual({ min: 89, max: 649 });
    });
});
