import { addDaysIso, countNights, quoteStay, todayIso } from "./pricing";

describe("countNights", () => {
    it("counts nights between two dates", () => {
        expect(countNights("2027-03-01", "2027-03-04")).toBe(3);
    });

    it("handles month and leap-year boundaries", () => {
        expect(countNights("2028-02-27", "2028-03-01")).toBe(3);
    });

    it("returns 0 for reversed or invalid ranges", () => {
        expect(countNights("2027-03-04", "2027-03-01")).toBe(0);
        expect(countNights("", "2027-03-01")).toBe(0);
        expect(countNights("not-a-date", "2027-03-01")).toBe(0);
    });
});

describe("quoteStay", () => {
    it("prices weekday nights with tax only", () => {
        // Mon 1 Mar 2027 → Thu 4 Mar 2027: three weekday nights.
        const quote = quoteStay(100, "2027-03-01", "2027-03-04");
        expect(quote).toMatchObject({
            nights: 3,
            weekendNights: 0,
            base: 300,
            taxes: 36,
            total: 336,
        });
    });

    it("adds a surcharge for Friday and Saturday nights", () => {
        // Thu 4 Mar → Sun 7 Mar 2027: Thu, Fri, Sat nights.
        const quote = quoteStay(100, "2027-03-04", "2027-03-07");
        expect(quote.weekendNights).toBe(2);
        expect(quote.weekendSurcharge).toBe(30);
        expect(quote.total).toBe(369.6);
    });

    it("discounts stays of a week or longer", () => {
        const quote = quoteStay(100, "2027-03-01", "2027-03-08");
        expect(quote.nights).toBe(7);
        expect(quote.longStayDiscount).toBeGreaterThan(0);
        expect(quote.total).toBeCloseTo((700 + 30 - quote.longStayDiscount) * 1.12, 2);
    });

    it("returns a zero quote for an invalid range", () => {
        expect(quoteStay(100, "2027-03-05", "2027-03-01").total).toBe(0);
    });
});

describe("date helpers", () => {
    it("adds days across months", () => {
        expect(addDaysIso("2027-01-30", 3)).toBe("2027-02-02");
    });

    it("formats today as YYYY-MM-DD", () => {
        expect(todayIso(new Date(2027, 5, 9, 12))).toBe("2027-06-09");
    });
});
