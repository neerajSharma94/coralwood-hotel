import { PHOTOS, unsplash } from "./images";

export interface Amenity {
    title: string;
    description: string;
    image: string;
    alt: string;
}

export const amenities: Amenity[] = [
    {
        title: "Infinity pool",
        description: "A heated saltwater pool on the cliff edge, with cabanas and a poolside bar.",
        image: unsplash(PHOTOS.pool, 900),
        alt: "Infinity pool surrounded by palm trees and thatched cabanas",
    },
    {
        title: "Tidewater restaurant",
        description:
            "Seasonal seafood from the morning catch, cooked over charcoal. Open for breakfast and dinner.",
        image: unsplash(PHOTOS.restaurant, 900),
        alt: "Plated seafood dish on a candlelit dinner table",
    },
    {
        title: "Saltstone spa",
        description: "Massages, mineral soaks and treatment rooms looking out over the bay.",
        image: unsplash(PHOTOS.spa, 900),
        alt: "Therapist giving a relaxing oil massage",
    },
    {
        title: "Private beach",
        description: "Two hundred metres of quiet sand with loungers, umbrellas and paddleboards.",
        image: unsplash(PHOTOS.beach, 900),
        alt: "White sand beach with a palm tree and turquoise water",
    },
    {
        title: "Fitness studio",
        description: "Free weights, rowers and morning yoga on the deck. Open 24 hours.",
        image: unsplash(PHOTOS.gym, 900),
        alt: "Bright gym with dumbbells and training equipment",
    },
    {
        title: "Sunset bar",
        description: "Local spirits, fresh coconut and a long happy hour while the sun goes down.",
        image: unsplash(PHOTOS.bar, 900),
        alt: "Stylish bar and dining room with warm lighting",
    },
];

export const highlights = [
    { value: "4.8", label: "Average guest rating" },
    { value: "12", label: "Rooms & suites" },
    { value: "200 m", label: "Private beach" },
    { value: "24/7", label: "Concierge" },
];

export const nearby = [
    { place: "Coralwood Bay old town", distance: "10 min walk" },
    { place: "Lighthouse Point trail", distance: "15 min walk" },
    { place: "Mangrove kayak tours", distance: "5 min drive" },
    { place: "Regional airport", distance: "35 min drive" },
];
