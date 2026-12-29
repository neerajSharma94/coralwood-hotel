import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { rooms } from "../data/rooms";
import SavedPage from "../pages/SavedPage";
import { renderPage } from "../test/render";
import { FavoriteButton } from "./FavoriteButton";

const [first, second] = rooms;

describe("favorites", () => {
    it("toggles and persists to localStorage", async () => {
        const user = userEvent.setup();
        renderPage(<FavoriteButton roomId={first!.id} roomName={first!.name} />);

        const button = screen.getByRole("button", { name: `Save ${first!.name}` });
        expect(button).toHaveAttribute("aria-pressed", "false");

        await user.click(button);
        expect(button).toHaveAttribute("aria-pressed", "true");
        expect(JSON.parse(localStorage.getItem("coralwood:favorites")!)).toEqual([first!.id]);

        await user.click(button);
        expect(JSON.parse(localStorage.getItem("coralwood:favorites")!)).toEqual([]);
    });

    it("shows saved rooms with a comparison table on the saved page", () => {
        localStorage.setItem("coralwood:favorites", JSON.stringify([first!.id, second!.id]));
        renderPage(<SavedPage />);

        expect(screen.getByRole("heading", { level: 2, name: first!.name })).toBeInTheDocument();
        const table = screen.getByRole("table");
        expect(table).toHaveTextContent(first!.name);
        expect(table).toHaveTextContent(second!.name);
    });

    it("shows an empty state when nothing is saved", () => {
        renderPage(<SavedPage />);
        expect(screen.getByText(/no saved rooms yet/i)).toBeInTheDocument();
    });
});
