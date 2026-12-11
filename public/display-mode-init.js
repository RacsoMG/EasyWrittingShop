// Applies a saved "desktop" display mode before first paint (no mobile-to-desktop flash).
// Loaded as a blocking classic script from index.html; an external file keeps the
// Content-Security-Policy free of inline-script hashes.
// Mirrors src/lib/display-mode.js: keep the storage key and viewport width in sync.
(function () {
  var mode = 'auto';
  try {
    if (localStorage.getItem('ews-display-mode') === 'desktop') mode = 'desktop';
  } catch (e) {
    // Storage blocked: stay in automatic responsive mode.
  }
  if (mode === 'desktop') {
    document.querySelector('meta[name="viewport"]').setAttribute('content', 'width=1280');
  }
  document.documentElement.setAttribute('data-display-mode', mode);
})();
