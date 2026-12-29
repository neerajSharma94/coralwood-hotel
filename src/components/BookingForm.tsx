import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from "react";
import {
    createReference,
    validateBooking,
    type BookingErrors,
    type BookingRequest,
} from "../lib/booking";
import { formatDate, formatPrice, pluralize } from "../lib/format";
import { addDaysIso, quoteStay, todayIso } from "../lib/pricing";
import type { Room } from "../types/room";
import styles from "./BookingForm.module.css";
import { Icon } from "./Icon";

type Field = keyof BookingRequest;

interface Confirmation {
    reference: string;
    request: BookingRequest;
    total: number;
}

export function BookingForm({ room, today = todayIso() }: { room: Room; today?: string }) {
    const id = useId();
    const [form, setForm] = useState<BookingRequest>(() => ({
        checkIn: addDaysIso(today, 7),
        checkOut: addDaysIso(today, 10),
        guests: Math.min(2, room.capacity),
        name: "",
        email: "",
        requests: "",
    }));
    const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
    const [submitted, setSubmitted] = useState(false);
    const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
    const confirmationRef = useRef<HTMLDivElement>(null);

    // Move focus to the confirmation so screen readers announce it and it scrolls into view.
    useEffect(() => {
        if (confirmation) confirmationRef.current?.focus();
    }, [confirmation]);

    const errors: BookingErrors = useMemo(
        () => validateBooking(form, { capacity: room.capacity, today }),
        [form, room.capacity, today],
    );
    const quote = useMemo(
        () => quoteStay(room.pricePerNight, form.checkIn, form.checkOut),
        [room.pricePerNight, form.checkIn, form.checkOut],
    );
    const datesValid = !errors.checkIn && !errors.checkOut && quote.nights > 0;

    const update = <K extends Field>(field: K, value: BookingRequest[K]) =>
        setForm((prev) => ({ ...prev, [field]: value }));
    const visibleError = (field: Field) =>
        submitted || touched[field] ? errors[field] : undefined;
    const fieldId = (field: Field) => `${id}-${field}`;
    const describedBy = (field: Field) =>
        visibleError(field) ? `${fieldId(field)}-error` : undefined;

    const onSubmit = (event: FormEvent) => {
        event.preventDefault();
        setSubmitted(true);
        if (Object.keys(errors).length > 0) {
            const firstInvalid = (Object.keys(errors) as Field[])[0];
            if (firstInvalid) document.getElementById(fieldId(firstInvalid))?.focus();
            return;
        }
        setConfirmation({ reference: createReference(), request: form, total: quote.total });
    };

    if (confirmation) {
        const { request } = confirmation;
        return (
            <div
                ref={confirmationRef}
                className={styles.card}
                role="status"
                aria-live="polite"
                tabIndex={-1}
            >
                <div className={styles.success}>
                    <Icon name="check" size={28} />
                </div>
                <h2 className={styles.heading}>Request received</h2>
                <p className="muted">
                    Thanks, {request.name.split(" ")[0]}! This is a demo, so nothing was sent, but
                    here's what we would confirm by email to <strong>{request.email}</strong>:
                </p>
                <dl className={styles.summary}>
                    <dt>Reference</dt>
                    <dd>{confirmation.reference}</dd>
                    <dt>Room</dt>
                    <dd>{room.name}</dd>
                    <dt>Check-in</dt>
                    <dd>{formatDate(request.checkIn)}</dd>
                    <dt>Check-out</dt>
                    <dd>{formatDate(request.checkOut)}</dd>
                    <dt>Guests</dt>
                    <dd>{request.guests}</dd>
                    <dt>Estimated total</dt>
                    <dd>{formatPrice(confirmation.total)}</dd>
                </dl>
                <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => {
                        setConfirmation(null);
                        setSubmitted(false);
                        setTouched({});
                    }}
                >
                    Make another request
                </button>
            </div>
        );
    }

    return (
        <form
            className={styles.card}
            onSubmit={onSubmit}
            noValidate
            aria-labelledby={`${id}-title`}
        >
            <div className={styles.priceRow}>
                <h2 id={`${id}-title`} className={styles.heading}>
                    Request to book
                </h2>
                <p className={styles.rate}>
                    <strong>{formatPrice(room.pricePerNight)}</strong>
                    <span className="muted"> / night</span>
                </p>
            </div>

            <div className={styles.row}>
                <div className={styles.field}>
                    <label htmlFor={fieldId("checkIn")}>Check-in</label>
                    <input
                        id={fieldId("checkIn")}
                        type="date"
                        min={today}
                        value={form.checkIn}
                        onChange={(e) => update("checkIn", e.target.value)}
                        onBlur={() => setTouched((t) => ({ ...t, checkIn: true }))}
                        aria-invalid={Boolean(visibleError("checkIn"))}
                        aria-describedby={describedBy("checkIn")}
                    />
                    <FieldError
                        id={`${fieldId("checkIn")}-error`}
                        message={visibleError("checkIn")}
                    />
                </div>
                <div className={styles.field}>
                    <label htmlFor={fieldId("checkOut")}>Check-out</label>
                    <input
                        id={fieldId("checkOut")}
                        type="date"
                        min={form.checkIn || today}
                        value={form.checkOut}
                        onChange={(e) => update("checkOut", e.target.value)}
                        onBlur={() => setTouched((t) => ({ ...t, checkOut: true }))}
                        aria-invalid={Boolean(visibleError("checkOut"))}
                        aria-describedby={describedBy("checkOut")}
                    />
                    <FieldError
                        id={`${fieldId("checkOut")}-error`}
                        message={visibleError("checkOut")}
                    />
                </div>
            </div>

            <div className={styles.field}>
                <label htmlFor={fieldId("guests")}>Guests</label>
                <select
                    id={fieldId("guests")}
                    value={form.guests}
                    onChange={(e) => update("guests", Number(e.target.value))}
                    aria-describedby={describedBy("guests")}
                >
                    {Array.from({ length: room.capacity }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n}>
                            {pluralize(n, "guest")}
                        </option>
                    ))}
                </select>
                <FieldError id={`${fieldId("guests")}-error`} message={visibleError("guests")} />
            </div>

            <div className={styles.field}>
                <label htmlFor={fieldId("name")}>Full name</label>
                <input
                    id={fieldId("name")}
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                    aria-invalid={Boolean(visibleError("name"))}
                    aria-describedby={describedBy("name")}
                />
                <FieldError id={`${fieldId("name")}-error`} message={visibleError("name")} />
            </div>

            <div className={styles.field}>
                <label htmlFor={fieldId("email")}>Email</label>
                <input
                    id={fieldId("email")}
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                    aria-invalid={Boolean(visibleError("email"))}
                    aria-describedby={describedBy("email")}
                />
                <FieldError id={`${fieldId("email")}-error`} message={visibleError("email")} />
            </div>

            <div className={styles.field}>
                <label htmlFor={fieldId("requests")}>
                    Special requests <span className="muted">(optional)</span>
                </label>
                <textarea
                    id={fieldId("requests")}
                    rows={2}
                    maxLength={500}
                    value={form.requests}
                    onChange={(e) => update("requests", e.target.value)}
                    placeholder="Late arrival, cot, anniversary…"
                />
            </div>

            {datesValid && (
                <section className={styles.quote} aria-label="Price estimate" aria-live="polite">
                    <div>
                        <span>
                            {formatPrice(room.pricePerNight)} × {pluralize(quote.nights, "night")}
                        </span>
                        <span>{formatPrice(quote.base)}</span>
                    </div>
                    {quote.weekendSurcharge > 0 && (
                        <div>
                            <span>Weekend nights ({quote.weekendNights})</span>
                            <span>+{formatPrice(quote.weekendSurcharge)}</span>
                        </div>
                    )}
                    {quote.longStayDiscount > 0 && (
                        <div className={styles.discount}>
                            <span>Long-stay discount</span>
                            <span>−{formatPrice(quote.longStayDiscount)}</span>
                        </div>
                    )}
                    <div>
                        <span>Taxes &amp; fees</span>
                        <span>{formatPrice(quote.taxes)}</span>
                    </div>
                    <div className={styles.total}>
                        <span>Estimated total</span>
                        <span>{formatPrice(quote.total)}</span>
                    </div>
                </section>
            )}

            <button type="submit" className="btn btn-primary">
                <Icon name="calendar" size={18} /> Request booking
            </button>
            <p className={styles.note}>
                Demo only. No payment is taken and no data leaves your browser.
            </p>
        </form>
    );
}

function FieldError({ id, message }: { id: string; message?: string }) {
    if (!message) return null;
    return (
        <p id={id} className={styles.error}>
            {message}
        </p>
    );
}
