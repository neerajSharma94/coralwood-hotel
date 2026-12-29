import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { rooms } from "../data/rooms";
import { renderPage } from "../test/render";
import RoomsPage from "./RoomsPage";

const roomHeadings = () =>
    within(screen.getByRole("region", { name: /available/i }))
        .queryAllByRole("heading", { level: 3 })
        .map((h) => h.textContent);

describe("RoomsPage", () => {
    it("lists every room by default", () => {
        renderPage(<RoomsPage />, { route: "/rooms" });
        expect(
            screen.getByRole("heading", { name: `${rooms.length} rooms available` }),
        ).toBeInTheDocument();
    });

    it("applies filters from the URL", () => {
        renderPage(<RoomsPage />, { route: "/rooms?type=suite" });
        const suites = rooms.filter((r) => r.type === "suite").map((r) => r.name);
        expect(roomHeadings()).toEqual(expect.arrayContaining(suites));
        expect(roomHeadings()).toHaveLength(suites.length);
    });

    it("updates the URL when a filter changes", async () => {
        const user = userEvent.setup();
        renderPage(<RoomsPage />, { route: "/rooms" });

        await user.click(screen.getByRole("checkbox", { name: /pet friendly/i }));

        expect(screen.getByTestId("location")).toHaveTextContent("/rooms?pets=1");
        const petRooms = rooms.filter((r) => r.petsAllowed);
        expect(roomHeadings()).toHaveLength(petRooms.length);
    });

    it("sorts by price", async () => {
        const user = userEvent.setup();
        renderPage(<RoomsPage />, { route: "/rooms" });

        await user.selectOptions(
            screen.getByRole("combobox", { name: /sort rooms/i }),
            "price-desc",
        );

        const mostExpensive = [...rooms].sort((a, b) => b.pricePerNight - a.pricePerNight)[0];
        expect(roomHeadings()[0]).toBe(mostExpensive?.name);
        expect(screen.getByTestId("location")).toHaveTextContent("sort=price-desc");
    });

    it("shows an empty state and resets filters", async () => {
        const user = userEvent.setup();
        renderPage(<RoomsPage />, { route: "/rooms?type=single&guests=3" });

        expect(screen.getByText(/no rooms match/i)).toBeInTheDocument();
        await user.click(screen.getByRole("button", { name: /clear filters/i }));

        expect(screen.getByTestId("location")).toHaveTextContent(/^\/rooms$/);
        expect(roomHeadings()).toHaveLength(rooms.length);
    });
});
