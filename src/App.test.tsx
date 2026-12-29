import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { AppRoutes } from "./App";
import { FavoritesProvider } from "./context/FavoritesProvider";
import { ThemeProvider } from "./context/ThemeProvider";
import { rooms } from "./data/rooms";

function renderApp(route: string) {
    return render(
        <MemoryRouter initialEntries={[route]}>
            <ThemeProvider>
                <FavoritesProvider>
                    <AppRoutes />
                </FavoritesProvider>
            </ThemeProvider>
        </MemoryRouter>,
    );
}

describe("App routing", () => {
    it("renders the home page", async () => {
        renderApp("/");
        expect(
            await screen.findByRole("heading", { level: 1, name: /ocean sets the pace/i }),
        ).toBeInTheDocument();
    });

    it("renders a room detail page from its slug", async () => {
        const room = rooms[0]!;
        renderApp(`/rooms/${room.slug}`);
        expect(
            await screen.findByRole("heading", { level: 1, name: room.name }),
        ).toBeInTheDocument();
        expect(screen.getByRole("form", { name: /request to book/i })).toBeInTheDocument();
    });

    it("shows a 404 for unknown rooms and pages", async () => {
        renderApp("/rooms/does-not-exist");
        expect(await screen.findByRole("heading", { name: /lost at sea/i })).toBeInTheDocument();
    });

    it("searches from the hero form", async () => {
        const user = userEvent.setup();
        renderApp("/");
        await user.selectOptions(await screen.findByLabelText(/room type/i), "suite");
        await user.click(screen.getByRole("button", { name: /check rooms/i }));
        expect(
            await screen.findByRole("heading", { level: 1, name: /find your room/i }),
        ).toBeInTheDocument();
        const suites = rooms.filter((r) => r.type === "suite" && r.capacity >= 2);
        expect(
            screen.getByRole("heading", { name: `${suites.length} rooms available` }),
        ).toBeInTheDocument();
    });

    it("toggles dark mode", async () => {
        const user = userEvent.setup();
        renderApp("/saved");
        await user.click(await screen.findByRole("button", { name: /switch to dark mode/i }));
        expect(document.documentElement.dataset.theme).toBe("dark");
        expect(screen.getByRole("button", { name: /switch to light mode/i })).toBeInTheDocument();
    });
});

describe("theme preference", () => {
    it("persists only an explicit choice", async () => {
        const user = userEvent.setup();
        renderApp("/saved");
        await screen.findByRole("heading", { level: 1, name: /saved rooms/i });
        expect(localStorage.getItem("coralwood:theme")).toBeNull();

        await user.click(screen.getByRole("button", { name: /switch to dark mode/i }));
        expect(localStorage.getItem("coralwood:theme")).toBe('"dark"');
    });
});
