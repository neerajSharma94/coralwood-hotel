// Global styles load first so component CSS modules can override them.
import "./styles/global.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { AppRoutes } from "./App";
import { FavoritesProvider } from "./context/FavoritesProvider";
import { ThemeProvider } from "./context/ThemeProvider";

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Root element #root not found");

createRoot(rootElement).render(
    <StrictMode>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
            <ThemeProvider>
                <FavoritesProvider>
                    <AppRoutes />
                </FavoritesProvider>
            </ThemeProvider>
        </BrowserRouter>
    </StrictMode>,
);
