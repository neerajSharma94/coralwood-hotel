import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { rooms } from "../data/rooms";
import { renderPage } from "../test/render";
import { BookingForm } from "./BookingForm";

const room = rooms.find((r) => r.capacity === 2)!;
const TODAY = "2027-03-01";

describe("BookingForm", () => {
    it("shows a live price estimate for the default dates", () => {
        renderPage(<BookingForm room={room} today={TODAY} />);
        expect(screen.getByRole("region", { name: /price estimate/i })).toHaveTextContent(
            /3 nights/,
        );
        expect(screen.getByText(/estimated total/i)).toBeInTheDocument();
    });

    it("shows validation errors and focuses the first invalid field", async () => {
        const user = userEvent.setup();
        renderPage(<BookingForm room={room} today={TODAY} />);

        await user.click(screen.getByRole("button", { name: /request booking/i }));

        expect(screen.getByText(/enter your full name/i)).toBeInTheDocument();
        expect(screen.getByText(/valid email/i)).toBeInTheDocument();
        expect(screen.getByLabelText(/full name/i)).toHaveFocus();
        expect(screen.getByLabelText(/full name/i)).toHaveAttribute("aria-invalid", "true");
    });

    it("rejects a check-out date before check-in", async () => {
        const user = userEvent.setup();
        renderPage(<BookingForm room={room} today={TODAY} />);

        const checkOut = screen.getByLabelText(/check-out/i);
        await user.clear(checkOut);
        await user.type(checkOut, "2027-03-02");
        await user.tab();

        expect(screen.getByText(/check-out must be after check-in/i)).toBeInTheDocument();
        expect(screen.queryByRole("region", { name: /price estimate/i })).not.toBeInTheDocument();
    });

    it("shows a confirmation summary for a valid request", async () => {
        const user = userEvent.setup();
        renderPage(<BookingForm room={room} today={TODAY} />);

        await user.type(screen.getByLabelText(/full name/i), "Asha Verma");
        await user.type(screen.getByLabelText(/email/i), "asha@example.com");
        await user.click(screen.getByRole("button", { name: /request booking/i }));

        const status = screen.getByRole("status");
        expect(status).toHaveTextContent(/request received/i);
        expect(status).toHaveTextContent(/CW-[A-Z0-9]{6}/);
        expect(status).toHaveTextContent(room.name);

        await user.click(screen.getByRole("button", { name: /make another request/i }));
        expect(screen.getByRole("button", { name: /request booking/i })).toBeInTheDocument();
    });
});
