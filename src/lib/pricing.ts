export const TAX_RATE = 0.12;
export const WEEKEND_SURCHARGE = 0.15;
export const LONG_STAY_NIGHTS = 7;
export const LONG_STAY_DISCOUNT = 0.1;

const DAY_MS = 24 * 60 * 60 * 1000;

function parseIsoDate(iso: string): Date | null {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
    const date = new Date(`${iso}T00:00:00Z`);
    return Number.isNaN(date.getTime()) ? null : date;
}

/** Number of nights between two ISO dates, or 0 if the range is invalid. */
export function countNights(checkIn: string, checkOut: string): number {
    const start = parseIsoDate(checkIn);
    const end = parseIsoDate(checkOut);
    if (!start || !end) return 0;
    return Math.max(0, Math.round((end.getTime() - start.getTime()) / DAY_MS));
}

export interface StayQuote {
    nights: number;
    weekendNights: number;
    base: number;
    weekendSurcharge: number;
    longStayDiscount: number;
    taxes: number;
    total: number;
}

const round2 = (n: number) => Math.round(n * 100) / 100;

/**
 * Estimates the cost of a stay. Friday and Saturday nights carry a surcharge,
 * stays of a week or longer get a discount, and taxes apply to the subtotal.
 */
export function quoteStay(pricePerNight: number, checkIn: string, checkOut: string): StayQuote {
    const nights = countNights(checkIn, checkOut);
    const start = parseIsoDate(checkIn);
    let weekendNights = 0;
    if (start) {
        for (let i = 0; i < nights; i++) {
            const day = new Date(start.getTime() + i * DAY_MS).getUTCDay();
            if (day === 5 || day === 6) weekendNights++;
        }
    }
    const base = pricePerNight * nights;
    const weekendSurcharge = round2(pricePerNight * WEEKEND_SURCHARGE * weekendNights);
    const beforeDiscount = base + weekendSurcharge;
    const longStayDiscount =
        nights >= LONG_STAY_NIGHTS ? round2(beforeDiscount * LONG_STAY_DISCOUNT) : 0;
    const subtotal = beforeDiscount - longStayDiscount;
    const taxes = round2(subtotal * TAX_RATE);
    return {
        nights,
        weekendNights,
        base,
        weekendSurcharge,
        longStayDiscount,
        taxes,
        total: round2(subtotal + taxes),
    };
}

/** Today's date as YYYY-MM-DD in the visitor's local timezone. */
export function todayIso(now: Date = new Date()): string {
    const offset = now.getTimezoneOffset() * 60 * 1000;
    return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

export function addDaysIso(iso: string, days: number): string {
    const date = parseIsoDate(iso) ?? new Date();
    return new Date(date.getTime() + days * DAY_MS).toISOString().slice(0, 10);
}
