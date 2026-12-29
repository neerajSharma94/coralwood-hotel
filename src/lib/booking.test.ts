import { createReference, validateBooking, type BookingRequest } from "./booking";

const valid: BookingRequest = {
    checkIn: "2027-05-10",
    checkOut: "2027-05-13",
    guests: 2,
    name: "Asha Verma",
    email: "asha@example.com",
    requests: "",
};
const ctx = { capacity: 2, today: "2027-05-01" };

describe("validateBooking", () => {
    it("accepts a complete, valid request", () => {
        expect(validateBooking(valid, ctx)).toEqual({});
    });

    it("requires dates and rejects past check-in", () => {
        expect(validateBooking({ ...valid, checkIn: "", checkOut: "" }, ctx)).toMatchObject({
            checkIn: expect.any(String),
            checkOut: expect.any(String),
        });
        expect(validateBooking({ ...valid, checkIn: "2027-04-20" }, ctx).checkIn).toMatch(/past/);
    });

    it("requires check-out after check-in and caps the stay length", () => {
        expect(validateBooking({ ...valid, checkOut: "2027-05-10" }, ctx).checkOut).toMatch(
            /after/,
        );
        expect(validateBooking({ ...valid, checkOut: "2027-06-30" }, ctx).checkOut).toMatch(
            /30 nights/,
        );
    });

    it("enforces room capacity", () => {
        expect(validateBooking({ ...valid, guests: 3 }, ctx).guests).toMatch(/up to 2/);
        expect(validateBooking({ ...valid, guests: 0 }, ctx).guests).toBeDefined();
    });

    it("validates name and email", () => {
        const errors = validateBooking({ ...valid, name: " ", email: "asha@" }, ctx);
        expect(errors.name).toBeDefined();
        expect(errors.email).toBeDefined();
    });
});

describe("createReference", () => {
    it("creates a CW- prefixed reference without ambiguous characters", () => {
        const ref = createReference();
        expect(ref).toMatch(/^CW-[A-HJ-NP-Z2-9]{6}$/);
    });

    it("is deterministic with an injected random source", () => {
        expect(createReference(() => 0)).toBe("CW-AAAAAA");
    });
});
