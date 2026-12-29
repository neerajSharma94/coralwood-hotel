import { useState, type KeyboardEvent } from "react";
import type { RoomImage } from "../types/room";
import styles from "./Gallery.module.css";
import { Icon } from "./Icon";
import { ResponsiveImage } from "./ResponsiveImage";

export function Gallery({ images, title }: { images: RoomImage[]; title: string }) {
    const [index, setIndex] = useState(0);
    const count = images.length;
    const current = images[index];
    if (!current) return null;

    const go = (delta: number) => setIndex((i) => (i + delta + count) % count);

    const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === "ArrowRight") go(1);
        if (event.key === "ArrowLeft") go(-1);
    };

    return (
        <section
            className={styles.gallery}
            aria-roledescription="carousel"
            aria-label={`${title} photos`}
        >
            <div
                className={styles.stage}
                tabIndex={0}
                onKeyDown={onKeyDown}
                aria-label="Use the left and right arrow keys to browse photos"
            >
                <ResponsiveImage
                    key={current.src}
                    src={current.src}
                    alt={current.alt}
                    sizes="(max-width: 1024px) 100vw, 760px"
                    priority={index === 0}
                    className={styles.main}
                />
                {count > 1 && (
                    <>
                        <button
                            type="button"
                            className={`${styles.nav} ${styles.prev}`}
                            onClick={() => go(-1)}
                            aria-label="Previous photo"
                        >
                            <Icon name="chevronLeft" />
                        </button>
                        <button
                            type="button"
                            className={`${styles.nav} ${styles.next}`}
                            onClick={() => go(1)}
                            aria-label="Next photo"
                        >
                            <Icon name="chevronRight" />
                        </button>
                        <span className={styles.counter} aria-live="polite">
                            {index + 1} / {count}
                        </span>
                    </>
                )}
            </div>
            {count > 1 && (
                <ul className={styles.thumbs}>
                    {images.map((image, i) => (
                        <li key={`${image.src}-${i}`}>
                            <button
                                type="button"
                                className={styles.thumb}
                                aria-current={i === index}
                                aria-label={`Show photo ${i + 1}: ${image.alt}`}
                                onClick={() => setIndex(i)}
                            >
                                <ResponsiveImage src={image.src} alt="" sizes="120px" />
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}
