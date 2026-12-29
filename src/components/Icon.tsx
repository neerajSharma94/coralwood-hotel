import type { SVGProps } from "react";

const PATHS = {
    heart: "M12 20.5s-7.5-4.6-9.6-9.4C1 7.9 3.1 4.5 6.5 4.5c2 0 3.6 1.1 4.5 2.7.9-1.6 2.5-2.7 4.5-2.7 3.4 0 5.5 3.4 4.1 6.6-2.1 4.8-9.6 9.4-9.6 9.4Z",
    sun: "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-15v2m0 16v2M4.2 4.2l1.4 1.4m12.8 12.8 1.4 1.4M2 12h2m16 0h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4",
    moon: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z",
    users: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm13 10v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
    size: "M3 9V3h6M21 9V3h-6M3 15v6h6M21 15v6h-6",
    paw: "M12 13c-3 0-5.5 2.6-5.5 4.8 0 1.6 1.4 2.2 2.8 2.2 1.1 0 1.8-.6 2.7-.6s1.6.6 2.7.6c1.4 0 2.8-.6 2.8-2.2C17.5 15.6 15 13 12 13ZM6 11.5a2 2.5 0 1 0 0-.01M18 11.5a2 2.5 0 1 0 0-.01M9.5 7.5a2 2.5 0 1 0 0-.01M14.5 7.5a2 2.5 0 1 0 0-.01",
    coffee: "M17 8h1a4 4 0 0 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8Zm3-6v2m4-2v2m4-2v2",
    star: "m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9 2.9-6Z",
    menu: "M3 6h18M3 12h18M3 18h18",
    close: "M18 6 6 18M6 6l12 12",
    chevronLeft: "m15 18-6-6 6-6",
    chevronRight: "m9 18 6-6-6-6",
    check: "M20 6 9 17l-5-5",
    bed: "M2 18V7m0 7h20v4M2 11h20a0 0 0 0 1 0 0v3M6 11V9a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2",
    eye: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
    pin: "M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
    wave: "M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 17c2-2 4-2 6 0s4 2 6 0 4-2 6 0M2 7c2-2 4-2 6 0s4 2 6 0 4-2 6 0",
    filter: "M3 5h18l-7 8v6l-4 2v-8L3 5Z",
    share: "M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7M16 6l-4-4-4 4M12 2v13",
    calendar:
        "M3 9h18M7 3v4M17 3v4M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z",
} as const;

export type IconName = keyof typeof PATHS;

interface IconProps extends Omit<SVGProps<SVGSVGElement>, "name"> {
    name: IconName;
    size?: number;
    filled?: boolean;
    /** Accessible label. Without one the icon is treated as decorative. */
    label?: string;
}

export function Icon({ name, size = 20, filled = false, label, ...rest }: IconProps) {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill={filled ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            role={label ? "img" : undefined}
            aria-label={label}
            aria-hidden={label ? undefined : true}
            focusable="false"
            {...rest}
        >
            <path d={PATHS[name]} />
        </svg>
    );
}
