import { Link } from "react-router";
import { Icon } from "../components/Icon";
import { Seo } from "../components/Seo";
import styles from "./NotFoundPage.module.css";

export default function NotFoundPage({
    message = "The page you're looking for has drifted out to sea.",
}: {
    message?: string;
}) {
    return (
        <section className={`container ${styles.page}`}>
            <Seo title="Page not found" description="This page could not be found." />
            <Icon name="wave" size={56} className={styles.icon} />
            <p className={styles.code}>404</p>
            <h1>Lost at sea</h1>
            <p className="muted">{message}</p>
            <div className={styles.actions}>
                <Link to="/" className="btn btn-primary">
                    Back to home
                </Link>
                <Link to="/rooms" className="btn btn-outline">
                    Browse rooms
                </Link>
            </div>
        </section>
    );
}
