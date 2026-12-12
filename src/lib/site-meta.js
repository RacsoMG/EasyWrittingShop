/**
 * Search/sharing metadata per page. Single source for page titles, the sitemap
 * (generated in vite.config.js) and the canonical URLs set at runtime.
 * Kept free of browser and Vite APIs so the build config can import it.
 */

export const SITE_NAME = 'EasyWritingShop';

export const DEFAULT_DESCRIPTION =
  'Professional research and academic writing support for college, undergraduate and ' +
  'postgraduate students in economics, medicine, psychology and more.';

/** Keys match the page names in pages.config.js. */
export const PAGE_META = {
  Home: {
    path: '/',
    title: `${SITE_NAME} | Academic Research & Writing Services`,
    description: DEFAULT_DESCRIPTION,
  },
  Services: {
    path: '/services',
    title: `Services | ${SITE_NAME}`,
    description:
      'Research papers, literature reviews, thesis and dissertation support, data analysis ' +
      'and academic editing for students at every level.',
  },
  Projects: {
    path: '/projects',
    title: `Projects | ${SITE_NAME}`,
    description:
      'Examples of analytical and investigative research projects delivered across economics, ' +
      'medicine, psychology and other academic fields.',
  },
  Contact: {
    path: '/contact',
    title: `Contact | ${SITE_NAME}`,
    description:
      'Tell us about your research project, academic level and deadline. We reply within 24 hours.',
  },
  Privacy: {
    path: '/privacy',
    title: `Privacy Policy | ${SITE_NAME}`,
    description: 'How EasyWritingShop handles the personal data you send through the contact form.',
  },
};

/**
 * Builds the absolute URL for a site path.
 *
 * @param {string} siteUrl Origin without trailing slash, e.g. https://example.com.
 * @param {string} path Path starting with "/".
 * @returns {string} Absolute URL.
 */
export function absoluteUrl(siteUrl, path) {
  return `${siteUrl.replace(/\/+$/, '')}${path}`;
}
