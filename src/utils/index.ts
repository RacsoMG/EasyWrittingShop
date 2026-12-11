/**
 * Canonical URL path for a page in pages.config.js: the landing page lives at "/", every
 * other page at its lowercase name. Router matching is case-insensitive, so legacy
 * links such as /Services keep working.
 */
export function createPageUrl(pageName: string): string {
    if (pageName === 'Home') return '/';
    return '/' + pageName.toLowerCase().replace(/ /g, '-');
}