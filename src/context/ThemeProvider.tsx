import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { getInitialTheme, THEME_STORAGE_KEY, ThemeContext, type Theme } from "./theme";

function hasSavedTheme(): boolean {
    try {
        return window.localStorage.getItem(THEME_STORAGE_KEY) !== null;
    } catch {
        return false;
    }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState<Theme>(getInitialTheme);

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
    }, [theme]);

    // Follow the operating system setting until the visitor picks a theme themselves.
    useEffect(() => {
        const media = window.matchMedia?.("(prefers-color-scheme: dark)");
        if (!media) return;
        const onChange = (event: MediaQueryListEvent) => {
            if (!hasSavedTheme()) setTheme(event.matches ? "dark" : "light");
        };
        media.addEventListener("change", onChange);
        return () => media.removeEventListener("change", onChange);
    }, []);

    const toggleTheme = useCallback(() => {
        setTheme((prev) => {
            const next = prev === "dark" ? "light" : "dark";
            try {
                window.localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(next));
            } catch {
                // Storage unavailable: the choice lasts for this visit only.
            }
            return next;
        });
    }, []);

    const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);
    return <ThemeContext value={value}>{children}</ThemeContext>;
}
