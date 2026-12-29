import { render, type RenderOptions } from "@testing-library/react";
import type { ReactElement, ReactNode } from "react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router";
import { FavoritesProvider } from "../context/FavoritesProvider";
import { ThemeProvider } from "../context/ThemeProvider";

/** Renders the current location so tests can assert on URL changes. */
export function LocationProbe() {
    const location = useLocation();
    return <div data-testid="location">{`${location.pathname}${location.search}`}</div>;
}

interface Options extends Omit<RenderOptions, "wrapper"> {
    route?: string;
    path?: string;
}

/** Renders a page inside the app providers at a given URL. */
export function renderPage(
    ui: ReactElement,
    { route = "/", path = "*", ...options }: Options = {},
) {
    const Wrapper = ({ children }: { children: ReactNode }) => (
        <MemoryRouter initialEntries={[route]}>
            <ThemeProvider>
                <FavoritesProvider>
                    <Routes>
                        <Route path={path} element={children} />
                    </Routes>
                    <LocationProbe />
                </FavoritesProvider>
            </ThemeProvider>
        </MemoryRouter>
    );
    return render(ui, { wrapper: Wrapper, ...options });
}
