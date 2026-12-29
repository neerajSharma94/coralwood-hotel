export const ROOM_TYPES = ["single", "double", "family", "suite"] as const;
export type RoomType = (typeof ROOM_TYPES)[number];

export type RoomView = "sea" | "garden" | "lagoon" | "courtyard";

export interface RoomImage {
    src: string;
    alt: string;
}

export interface Room {
    id: string;
    slug: string;
    name: string;
    type: RoomType;
    /** Nightly rate in USD, before taxes. */
    pricePerNight: number;
    /** Floor area in square metres. */
    size: number;
    capacity: number;
    beds: string;
    view: RoomView;
    petsAllowed: boolean;
    breakfastIncluded: boolean;
    featured: boolean;
    /** Average guest rating out of 5. */
    rating: number;
    reviewCount: number;
    summary: string;
    description: string;
    amenities: string[];
    images: RoomImage[];
}
