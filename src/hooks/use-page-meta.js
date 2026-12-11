import { useEffect } from 'react';

import { DEFAULT_DESCRIPTION, PAGE_META, SITE_NAME, absoluteUrl } from '@/lib/site-meta';

// Injected at build time (vite.config.js); falls back to the current origin in dev and tests.
const SITE_URL = import.meta.env.VITE_SITE_URL || window.location.origin;

const setMetaContent = (selector, content) => {
  document.querySelector(selector)?.setAttribute('content', content);
};

/**
 * Applies a page's title, description and canonical URL to the document head, so each
 * route is indexed and shared with its own metadata instead of the site-wide defaults.
 *
 * @param {string} pageName Page key from pages.config.js; unknown keys use site defaults.
 */
export function usePageMeta(pageName) {
  useEffect(() => {
    const meta = PAGE_META[pageName] ?? { path: '/', title: SITE_NAME, description: DEFAULT_DESCRIPTION };
    const url = absoluteUrl(SITE_URL, meta.path);

    document.title = meta.title;
    setMetaContent('meta[name="description"]', meta.description);
    setMetaContent('meta[property="og:title"]', meta.title);
    setMetaContent('meta[property="og:description"]', meta.description);
    setMetaContent('meta[property="og:url"]', url);
    setMetaContent('meta[name="twitter:title"]', meta.title);
    setMetaContent('meta[name="twitter:description"]', meta.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
  }, [pageName]);
}
