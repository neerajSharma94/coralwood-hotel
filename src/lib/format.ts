const currency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
});

export const formatPrice = (amount: number): string => currency.format(amount);

const dateFormat = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
});

/** Formats an ISO date (YYYY-MM-DD) without timezone surprises. */
export const formatDate = (isoDate: string): string =>
    dateFormat.format(new Date(`${isoDate}T00:00:00Z`));

export const capitalize = (value: string): string => value.charAt(0).toUpperCase() + value.slice(1);

export const pluralize = (count: number, singular: string, plural = `${singular}s`): string =>
    `${count} ${count === 1 ? singular : plural}`;
