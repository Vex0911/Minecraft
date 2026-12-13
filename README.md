# Eaglercraft 1.12.2 — extracted project

This is a structural extraction of the uploaded single-file client, not a source-code decompilation.

## Files
- `index.html` — page shell, now loading separate JavaScript files.
- `scripts/launch-config.js` — launch options and relay configuration.
- `scripts/loader.js` — original loader code, kept intact.
- `scripts/client-bootstrap.js` — bootstrap code; the embedded binary was moved to `assets/client-assets.epw`.
- `assets/client-assets.epw` — embedded Eaglercraft EPW/WASM asset bundle (binary; not human-readable source).
- `assets/loader-background.png` and `assets/page-icon.png` — extracted PNG images.

## Important
- The original uploaded `index.html` is not modified; this is a separate extracted copy.
- JavaScript contents are preserved rather than aggressively reformatted, to avoid changing behavior.
- The large binary bundle is a compiled asset/container, not the original Java source.
- Keep the folder structure when hosting. The page expects the `scripts/` and `assets/` paths relative to `index.html`.
