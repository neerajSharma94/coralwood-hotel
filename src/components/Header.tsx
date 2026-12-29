import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { useFavorites } from "../context/favorites";
import { useTheme } from "../context/theme";
import styles from "./Header.module.css";
import { Icon } from "./Icon";

const NAV_LINKS = [
    { to: "/", label: "Home", end: true },
    { to: "/rooms", label: "Rooms", end: false },
] as const;

export function Header() {
    const { theme, toggleTheme } = useTheme();
    const { favorites } = useFavorites();
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const navClass = ({ isActive }: { isActive: boolean }) =>
        isActive ? `${styles.link} ${styles.active}` : styles.link;

    return (
        <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
            <div className={`container ${styles.inner}`}>
                <Link to="/" className={styles.brand} aria-label="Coralwood Hotel, home">
                    <Icon name="wave" size={26} />
                    <span>
                        Coralwood<span className={styles.brandSub}>Hotel</span>
                    </span>
                </Link>

                <nav aria-label="Main" className={styles.nav}>
                    <ul
                        id="main-menu"
                        className={`${styles.menu} ${menuOpen ? styles.menuOpen : ""}`}
                        // Close the mobile menu after a link is chosen.
                        onClick={(event) => {
                            if ((event.target as HTMLElement).closest("a")) setMenuOpen(false);
                        }}
                    >
                        {NAV_LINKS.map((link) => (
                            <li key={link.to}>
                                <NavLink to={link.to} end={link.end} className={navClass}>
                                    {link.label}
                                </NavLink>
                            </li>
                        ))}
                        <li>
                            <NavLink to="/saved" className={navClass}>
                                Saved
                                {favorites.length > 0 && (
                                    <span className={styles.badge}>
                                        {favorites.length}
                                        <span className="visually-hidden"> rooms</span>
                                    </span>
                                )}
                            </NavLink>
                        </li>
                    </ul>

                    <div className={styles.actions}>
                        <button
                            type="button"
                            className={styles.iconButton}
                            onClick={toggleTheme}
                            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                        >
                            <Icon name={theme === "dark" ? "sun" : "moon"} />
                        </button>
                        <Link to="/rooms" className={`btn btn-primary ${styles.cta}`}>
                            Book a stay
                        </Link>
                        <button
                            type="button"
                            className={`${styles.iconButton} ${styles.menuToggle}`}
                            aria-expanded={menuOpen}
                            aria-controls="main-menu"
                            aria-label={menuOpen ? "Close menu" : "Open menu"}
                            onClick={() => setMenuOpen((open) => !open)}
                        >
                            <Icon name={menuOpen ? "close" : "menu"} />
                        </button>
                    </div>
                </nav>
            </div>
        </header>
    );
}
