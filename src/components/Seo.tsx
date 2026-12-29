import { pageTitle } from "../hooks/useDocumentMeta";

/** React 19 hoists <title> and <meta> into <head> automatically. */
export function Seo({ title, description }: { title?: string; description: string }) {
    const fullTitle = pageTitle(title);
    return (
        <>
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
        </>
    );
}
