/**
 * Photos are hotlinked from Unsplash (https://unsplash.com/license).
 * Each helper builds a resized, auto-format URL so the browser downloads only what it needs.
 */
const UNSPLASH = "https://images.unsplash.com/photo-";

export function unsplash(id: string, width = 1200): string {
    return `${UNSPLASH}${id}?auto=format&fit=crop&w=${width}&q=75`;
}

export function unsplashSrcSet(id: string, widths: number[] = [480, 800, 1200, 1600]): string {
    return widths.map((w) => `${unsplash(id, w)} ${w}w`).join(", ");
}

/** Extracts the Unsplash photo id from a URL produced by {@link unsplash}. */
export function photoIdFromUrl(url: string): string | null {
    const match = /photo-([\w-]+)\?/.exec(url);
    return match?.[1] ?? null;
}

export const PHOTOS = {
    hero: "1540541338287-41700207dee6",
    exterior: "1566073771259-6a8506099945",
    poolNight: "1542314831-068cd1dbfeeb",
    pool: "1520250497591-112f2f40a3f4",
    beach: "1519046904884-53103b34b206",
    restaurant: "1414235077428-338989a2e8c0",
    bar: "1517248135467-4c7edcad34c4",
    spa: "1544161515-4ab6ce6db874",
    gym: "1534438327276-14e5300c3a48",
    deck: "1584132967334-10e028bd69f7",
    bathMarble: "1552321554-5fefe8c9ef14",
    bathGlass: "1584622650111-993a426fbf0a",
} as const;
