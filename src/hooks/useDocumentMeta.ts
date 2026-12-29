export const SITE_NAME = "Coralwood Hotel";

/** Builds a page title like "Rooms · Coralwood Hotel". */
export const pageTitle = (title?: string): string =>
    title ? `${title} · ${SITE_NAME}` : SITE_NAME;
