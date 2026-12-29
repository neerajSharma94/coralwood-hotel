import { countNights } from "./pricing";

export interface BookingRequest {
    checkIn: string;
    checkOut: string;
    guests: number;
    name: string;
    email: string;
    requests: string;
}

export type BookingErrors = Partial<Record<keyof BookingRequest, string>>;

export const MAX_NIGHTS = 30;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateBooking(
    form: BookingRequest,
    { capacity, today }: { capacity: number; today: string },
): BookingErrors {
    const errors: BookingErrors = {};

    if (!form.checkIn) errors.checkIn = "Choose a check-in date.";
    else if (form.checkIn < today) errors.checkIn = "Check-in can't be in the past.";

    if (!form.checkOut) errors.checkOut = "Choose a check-out date.";
    else if (form.checkIn && form.checkOut <= form.checkIn)
        errors.checkOut = "Check-out must be after check-in.";
    else if (countNights(form.checkIn, form.checkOut) > MAX_NIGHTS)
        errors.checkOut = `Online requests are limited to ${MAX_NIGHTS} nights.`;

    if (!Number.isInteger(form.guests) || form.guests < 1)
        errors.guests = "At least one guest is required.";
    else if (form.guests > capacity)
        errors.guests = `This room sleeps up to ${capacity} ${capacity === 1 ? "guest" : "guests"}.`;

    if (form.name.trim().length < 2) errors.name = "Please enter your full name.";

    if (!EMAIL_PATTERN.test(form.email.trim())) errors.email = "Enter a valid email address.";

    if (form.requests.length > 500) errors.requests = "Keep special requests under 500 characters.";

    return errors;
}

/** A short, human-friendly reference shown on the confirmation screen. */
export function createReference(random: () => number = Math.random): string {
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let ref = "CW-";
    for (let i = 0; i < 6; i++) ref += alphabet[Math.floor(random() * alphabet.length)];
    return ref;
}
