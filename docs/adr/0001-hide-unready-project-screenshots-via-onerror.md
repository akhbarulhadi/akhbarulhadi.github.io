# Hide unready project screenshots via `onerror` fallback

Some project screenshots in `public/images/` (`cashier-pos-none.jpeg`, `bridge-none.png`) are intentionally suffixed with `-none` while `src/data/cv.json` still references the original filenames (`/images/cashier-pos.jpeg`, `/images/bridge.png`). Because those screenshots are not yet good enough to display on the portfolio page, we keep the mismatch so the browser's `onerror` handler in `src/components/Projects.astro` falls back to `/images/no-image.svg` instead of showing them.
