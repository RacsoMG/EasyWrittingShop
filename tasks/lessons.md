# Lessons

### Brand name must match the live URL
- **Correction (2026-12-12):** Brand was set to "EasyWorkShop", but the site is reached at an
  "easywritingshop" address. User asked to rename everything to "EasyWritingShop".
- **Rule:** Before fixing a brand/site name, check the production domain / URL and make the
  name match it. Rename in one sweep: `SITE_NAME` in `src/lib/site-meta.js`, `index.html` meta,
  `public/site.webmanifest`, footer, page copy, README, package name, placeholder emails, tests.
- **Check:** `grep -rniE "easy[ _-]*(work|writ+ing)[ _-]*shop"` excluding node_modules/dist.

### Brand text can be split across JSX elements
- **Correction (2026-12-12):** After the rename, the header/footer logo and hero still showed
  "EasyWorkShop" because they render `Easy<span>WorkShop</span>`, which a full-name grep misses.
- **Rule:** When renaming, also grep each word of the name on its own (e.g. `WorkShop`, `Work`),
  then check the running site (logo, hero, footer) before calling it done.
