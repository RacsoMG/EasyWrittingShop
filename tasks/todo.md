# Remove Admin/auth, static content, real validated contact form

Decision (user, 2026-12-11): no database, no accounts, fully anonymous site.
Contact submissions must reach paretso@yahoo.com; every field validated and compulsory.

- [x] Delete Admin page + dead auth code: `pages/Admin.jsx`, `lib/AuthContext.jsx`,
      `components/ProtectedRoute.jsx`, `components/UserNotRegisteredError.jsx`, `lib/app-params.js`,
      `api/apiClient.js` (logs bodies), `lib/NavigationTracker.jsx`; unregister in `pages.config.js`
- [x] `lib/local-data.js` → read-only static content (no localStorage, no create/update/delete)
- [x] `lib/contact-form.js`: zod schema (all fields required), honeypot, FormSubmit AJAX sender
      to paretso@yahoo.com, single `COMPANY_CONTACT_EMAIL` constant
- [x] Contact page: inline per-field errors (aria-invalid/describedby), honest success/failure toasts
- [x] Mount Sonner `<Toaster>` (toasts never rendered before)
- [x] Show company email (constant) in Contact, ContactCTA, footer
- [x] Tests: schema + sender (mocked fetch) + static content; lint, typecheck, build, test
- [x] README update

## Review
- Deleted 7 files (Admin page, mock auth, dead API stub). `/Admin` now 404s; bundle has no admin/auth code.
- Content is static (`local-data.js`): no localStorage reads/writes, no CRUD.
- Contact form: zod schema, 6 required fields (name, email, phone, level, service, message),
  inline errors with aria-invalid/describedby, focus first error, honeypot, success toast only
  after relay confirms; failure toast keeps the form filled.
- Sonner `<Toaster>` mounted: toasts were previously never rendered.
- Verified: 51 unit tests, lint, typecheck, build; Chrome E2E 15/15 (relay intercepted, no real mail sent).

Follow-ups:
- Inbox owner must click FormSubmit activation email after first real submission.
- Address is visible in the JS bundle; use FormSubmit alias via VITE_CONTACT_ENDPOINT to hide it.
- When adding CSP: `connect-src https://formsubmit.co`.
- `entities/` (SQL/CSV with PII + plaintext seed passwords) is now unused; delete + purge history.
