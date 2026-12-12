# Launch prep (Vercel)

Decisions (user, 2026-12-11): name = EasyWorkShop only (superseded 2026-12-12: name = EasyWritingShop, to match the site URL); remove social links; host = Vercel;
write a basic privacy policy.

- [x] Brand: every "EasyWrittingShop" → "EasyWorkShop" (title, meta, manifest)
- [x] Remove social links (Contact page)
- [x] `public/`: favicon.svg, apple-touch-icon.png, icons, site.webmanifest, og-image.png
- [x] Move pre-paint display-mode script to `public/display-mode-init.js` (CSP without hashes; fixes mojibake)
- [x] SEO: description, Open Graph/Twitter, canonical, theme-color; per-page title/description/canonical
- [x] robots.txt + sitemap.xml generated at build from site URL (SITE_URL or Vercel production URL)
- [x] Lowercase canonical URLs; legacy PascalCase still resolve
- [x] `vercel.json`: SPA rewrite, security headers + CSP (connect-src formsubmit.co), asset caching
- [x] 3D chunk: stop eager modulepreload
- [x] Privacy page + footer link + notice under contact form
- [x] Delete `entities/` (PII + plaintext passwords); history purge = separate, needs confirmation
- [x] Verify: tests, lint, typecheck, build, Chrome E2E against `vite preview` with headers

## Review
- Brand: only "EasyWritingShop"; titles/descriptions single-sourced in `src/lib/site-meta.js`
  (index.html placeholders filled at build, per-page meta via `usePageMeta`).
- URLs: canonical lowercase (`/services`, Home = `/`); `/Services` still resolves (router is case-insensitive).
- `vercel.json`: SPA rewrite, CSP/HSTS/nosniff/frame DENY/Referrer/Permissions/COOP, immutable `/assets`.
  `vite preview` serves the same headers, so CSP breakage shows locally.
- 3D chunk: removed `manualChunks`; it pulled shared deps into the three chunk, forcing an eager
  ~950 KB modulepreload. Now loads lazily after the main bundle.
- Privacy page `/privacy`, footer link (dead "Terms of Service" `#` link removed), notice under form.
- `entities/` deleted from the working tree (still in git history).
- Verified: 55 unit tests, lint, typecheck, build; Chrome E2E 27/27 under production CSP
  (all pages, legacy URL, contact submit, static files, mobile desktop-mode).

Follow-ups:
- Set `SITE_URL` in Vercel once a custom domain exists.
- Purge `entities/` + seed passwords/PII from git history (force-push; needs explicit OK).
- Privacy text is a basic template, not legal advice; review before relying on it.
- Remaining from audit: unused deps + npm audit, error boundary, 404 inside layout, CI, coverage tool.
