import { readFileSync } from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

import { PAGE_META, absoluteUrl } from './src/lib/site-meta.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

/**
 * Public origin used for canonical URLs, Open Graph tags, robots.txt and sitemap.xml.
 * SITE_URL wins (set it once a custom domain exists); otherwise Vercel's production
 * domain, which Vercel exposes to every build.
 */
const resolveSiteUrl = () => {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/+$/, '')
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  return 'http://localhost:4173'
}

const SITE_URL = resolveSiteUrl()

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * Fills index.html placeholders from src/lib/site-meta.js (the landing page's metadata is the
 * default crawlers see before JS runs) and emits robots.txt + sitemap.xml for SITE_URL.
 */
const seoFilesPlugin = () => ({
  name: 'seo-files',
  transformIndexHtml: (html) =>
    html
      .replaceAll('__SITE_URL__', SITE_URL)
      .replaceAll('__SITE_TITLE__', escapeHtml(PAGE_META.Home.title))
      .replaceAll('__SITE_DESCRIPTION__', escapeHtml(PAGE_META.Home.description)),
  generateBundle() {
    const urls = Object.values(PAGE_META)
      .map(({ path: pagePath }) => `  <url><loc>${absoluteUrl(SITE_URL, pagePath)}</loc></url>`)
      .join('\n')
    this.emitFile({
      type: 'asset',
      fileName: 'sitemap.xml',
      source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    })
    this.emitFile({
      type: 'asset',
      fileName: 'robots.txt',
      source: `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl(SITE_URL, '/sitemap.xml')}\n`,
    })
  },
})

// `vite preview` serves the same security headers as production, so CSP problems show up locally.
const productionHeaders = Object.fromEntries(
  JSON.parse(readFileSync(path.resolve(__dirname, 'vercel.json'), 'utf8'))
    .headers.find(({ source }) => source === '/(.*)')
    .headers.map(({ key, value }) => [key, value]),
)
// HSTS and upgrade-insecure-requests would break plain-http localhost.
delete productionHeaders['Strict-Transport-Security']
productionHeaders['Content-Security-Policy'] = productionHeaders['Content-Security-Policy']
  .replace(/;\s*upgrade-insecure-requests/, '')

// https://vite.dev/config/
export default defineConfig({
  logLevel: 'error', // Suppress warnings, only show errors
  plugins: [react(), seoFilesPlugin()],
  define: {
    'import.meta.env.VITE_SITE_URL': JSON.stringify(SITE_URL),
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  preview: {
    headers: productionHeaders,
  },
});
