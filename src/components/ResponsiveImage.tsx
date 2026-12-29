import type { ImgHTMLAttributes } from "react";
import { photoIdFromUrl, unsplashSrcSet } from "../data/images";

interface ResponsiveImageProps extends ImgHTMLAttributes<HTMLImageElement> {
    src: string;
    alt: string;
    /** CSS sizes hint, e.g. "(max-width: 760px) 100vw, 33vw". */
    sizes?: string;
    priority?: boolean;
}

/** An <img> with srcset for Unsplash photos, lazy-loaded unless it is above the fold. */
export function ResponsiveImage({
    src,
    alt,
    sizes = "100vw",
    priority = false,
    ...rest
}: ResponsiveImageProps) {
    const id = photoIdFromUrl(src);
    return (
        <img
            src={src}
            srcSet={id ? unsplashSrcSet(id) : undefined}
            sizes={id ? sizes : undefined}
            alt={alt}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            decoding="async"
            {...rest}
        />
    );
}
