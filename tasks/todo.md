# Desktop Version mode on mobile

- [x] Audit: layout switching = Tailwind breakpoints vs `width=device-width` viewport; no display-mode concept
- [x] `src/lib/display-mode.js` — mode state, storage (fault tolerant), viewport apply
- [x] Inline pre-paint script in `index.html` restores saved mode (no flash)
- [x] `useDisplayMode` hook + `DisplayModeToggle` component
- [x] Toggle in mobile menu + footer; hamburger a11y attrs (aria-label/expanded/controls)
- [x] Unit tests (`src/lib/display-mode.test.js`)
- [x] E2E in real Chrome (playwright-core, scratchpad script): 100/100 checks

## Review
Desktop mode pins viewport to `width=1280` (same mechanism as browser "Request desktop site"),
so every media query, `innerWidth` and `matchMedia` see desktop width → genuine desktop layout,
no duplicated CSS, zoom preserved. Switching reloads once for clean zoom state.

Limitations:
- Desktop browsers ignore viewport meta: on a narrow desktop window desktop mode has no effect
  (toggle stays visible to revert). Target is touch devices, where it works.
- `min-h-screen` sections become tall in portrait desktop mode (viewport height scales with
  1280 width) — identical to native "Request desktop site" behaviour.
