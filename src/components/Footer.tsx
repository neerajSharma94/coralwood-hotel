import { Link } from "react-router";
import styles from "./Footer.module.css";
import { Icon } from "./Icon";

export function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.grid}`}>
                <div>
                    <p className={styles.brand}>
                        <Icon name="wave" size={22} /> Coralwood Hotel
                    </p>
                    <p className="muted">
                        A small, independent seaside hotel on the edge of Coralwood Bay, with sea
                        views, slow mornings and great coffee.
                    </p>
                </div>
                <div>
                    <h2 className={styles.heading}>Explore</h2>
                    <ul className={styles.list}>
                        <li>
                            <Link to="/rooms">All rooms</Link>
                        </li>
                        <li>
                            <Link to="/rooms?type=suite">Suites</Link>
                        </li>
                        <li>
                            <Link to="/rooms?pets=1">Pet-friendly rooms</Link>
                        </li>
                        <li>
                            <Link to="/saved">Saved rooms</Link>
                        </li>
                    </ul>
                </div>
                <div>
                    <h2 className={styles.heading}>Visit</h2>
                    <address className={styles.address}>
                        <span>
                            <Icon name="pin" size={16} /> 12 Lighthouse Road, Coralwood Bay
                        </span>
                        <span>Check-in from 2 pm · Check-out by 11 am</span>
                    </address>
                </div>
            </div>
            <div className={`container ${styles.bottom}`}>
                <p>
                    © {new Date().getFullYear()} Coralwood Hotel. A fictional hotel built as a
                    portfolio project.
                </p>
                <p>
                    Photos from{" "}
                    <a href="https://unsplash.com" target="_blank" rel="noreferrer">
                        Unsplash
                    </a>
                </p>
            </div>
        </footer>
    );
}
