import { useEffect } from 'react';

const SITE_URL = 'https://jaidesigner.netlify.app';
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;

export const useSEO = ({ title, description, url, image, type = 'website', structuredData }) => {
    useEffect(() => {
        const resolvedImage = image || DEFAULT_IMAGE;
        const resolvedUrl = url || SITE_URL;

        // Update <title>
        document.title = title;

        // Helper to update a single meta/link attribute
        const setMeta = (selector, attr, value) => {
            const el = document.querySelector(selector);
            if (el) el.setAttribute(attr, value);
        };

        setMeta('meta[name="description"]', 'content', description);
        setMeta('meta[name="author"]', 'content', 'Jai Tej');

        // Update canonical — create if missing
        let canonical = document.querySelector('link[rel="canonical"]');
        if (!canonical) {
            canonical = document.createElement('link');
            canonical.setAttribute('rel', 'canonical');
            document.head.appendChild(canonical);
        }
        canonical.setAttribute('href', resolvedUrl);

        // Update Open Graph tags
        setMeta('meta[property="og:title"]', 'content', title);
        setMeta('meta[property="og:description"]', 'content', description);
        setMeta('meta[property="og:url"]', 'content', resolvedUrl);
        setMeta('meta[property="og:type"]', 'content', type);
        setMeta('meta[property="og:image"]', 'content', resolvedImage);
        setMeta('meta[property="og:image:alt"]', 'content', title);

        // Update Twitter Card tags
        setMeta('meta[property="twitter:title"]', 'content', title);
        setMeta('meta[property="twitter:description"]', 'content', description);
        setMeta('meta[property="twitter:url"]', 'content', resolvedUrl);
        setMeta('meta[property="twitter:image"]', 'content', resolvedImage);
        setMeta('meta[property="twitter:image:alt"]', 'content', title);

        // Inject / update JSON-LD structured data
        if (structuredData) {
            const SCRIPT_ID = 'jai-jsonld-page';
            let script = document.getElementById(SCRIPT_ID);
            if (!script) {
                script = document.createElement('script');
                script.id = SCRIPT_ID;
                script.type = 'application/ld+json';
                document.head.appendChild(script);
            }
            script.textContent = JSON.stringify(structuredData);
        }

        // Cleanup JSON-LD on unmount
        return () => {
            const script = document.getElementById('jai-jsonld-page');
            if (script) script.remove();
        };

    }, [title, description, url, image, type, structuredData]);
};
