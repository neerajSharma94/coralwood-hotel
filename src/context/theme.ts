import { createContext, useContext } from "react";

export type Theme = "light" | "dark";

export interface ThemeContextValue {
    theme: Theme;
    toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);

export function useTheme(): ThemeContextValue {
    const ctx = useContext(ThemeContext);
    if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
    return ctx;
}

export const THEME_STORAGE_KEY = "coralwood:theme";

/** Saved choice first, then the operating system preference. */
export function getInitialTheme(): Theme {
    try {
        const saved = JSON.parse(window.localStorage.getItem(THEME_STORAGE_KEY) ?? "null");
        if (saved === "light" || saved === "dark") return saved;
    } catch {
        // fall through to the system preference
    }
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
