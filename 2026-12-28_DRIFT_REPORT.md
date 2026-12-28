## design_draft.md

* **Missing `site` metadata in `astro.config.mjs`:** Design specifies configuring `site` metadata alongside `output: 'static'`; current file contains only `output: 'static'`.
* **Empty project & certification URLs in `src/data/cv.json`:** Design Goal 4 and Verification Checklist item 3 require working Live, GitHub, PyPI, and credential URLs with no placeholder items. Currently, 7 of 8 project links (Cashier POS, Talent Bridge, Urban Street Scrapper, Geoportal PERKIMTAN, Applenesia Academy, PANASONIC, Supply Controller) and all 9 certification `url` fields are empty strings (`""`). `src/components/Projects.astro` renders `(URL pending)` for those entries.
* **Unverified `githubUrl` and `linkedinUrl` in `src/data/cv.json`:** Both URLs use inferred slugs (`https://github.com/akhbarulhadi`, `https://www.linkedin.com/in/akhbarul-hadi`) because the source PDF did not expose embedded hyperlink targets.
* **Missing favicon in `src/layouts/BaseLayout.astro`:** Design specifies a favicon link in `BaseLayout.astro`; the layout currently has no `<link rel="icon">` tag and no favicon asset exists in `public/`.
* **Unverified checklist items (4–6):** Responsive visual checks (`375px`, `768px`, `1280px+`), print preview (`Ctrl+P`), and Lighthouse audit (`>= 98`) specified in the design have not been executed yet.

---

## design_draft.md (Updated Audit — 10:51)

* **Theme & Visual Direction expanded beyond design:** `design_draft.md` specifies a minimal system-font static layout with automatic `prefers-color-scheme` and `<1 KB` JS. The current implementation uses a dark-first Blueprint dot-grid theme, manual Animated Pill Switch with *View Transitions API* circular wave reveal (`Header.astro`, `global.css`, `index.astro`), interactive Mini Terminal (`Hero.astro`), Command Palette (`Ctrl+K`), Project Quick-View Drawer, cursor spotlight glow, and scroll-reveal animations (`IntersectionObserver`).
* **`Download CV (PDF)` removed:** `design_draft.md` specifies a `Download CV (PDF)` action in `Header.astro` and `Hero.astro`; both buttons and the Command Palette entry were removed per user request (`public/CV-Akhbarul-Hadi-Eng.pdf` still exists in `public/`).
* **GPA removed from display:** `design_draft.md` requires displaying `GPA 3.69 / 4.00 (Cum Laude)`. Currently `education.gpa` is cleared (`""`) and omitted from `Hero`, `Education.astro`, and the terminal `whoami` command per user request.
* **Footer simplified:** `Footer.astro` omits the `PyPI` link and the `Built with Astro (static HTML/CSS)` label per user request.
* **Missing `site` metadata in `astro.config.mjs`:** Still only configures `output: 'static'` without a `site` URL (waiting on final deployment domain).
* **Unverified `githubUrl` and `linkedinUrl` in `src/data/cv.json`:** Still use inferred slugs (`https://github.com/akhbarulhadi`, `https://www.linkedin.com/in/akhbarul-hadi`).
* **Unverified checklist items (4–6):** Responsive visual checks (`375px`, `768px`, `1280px+`), print preview (`Ctrl+P`), and Lighthouse audit (`>= 98`) have not been executed yet.

---

## design_draft.md (Final Pre-Launch Audit — 12:04)

* **Visual & interactive upgrades beyond initial draft:** Blueprint dark-first dot-grid theme, Animated Pill Switch with *View Transitions API* circular wave reveal, interactive Mini Terminal (`Hero.astro`, without `pip` command), Command Palette (`Ctrl+K`), Project Quick-View Drawer, cursor spotlight glow, and scroll-reveal animations (`IntersectionObserver`).
* **Removed items per user decisions:** `Download CV (PDF)` buttons and `public/CV-Akhbarul-Hadi-Eng.pdf` copy removed; `cvPdfPath` removed from `src/data/cv.json`; `GPA` (`3.69 / 4.00`) removed from display; `phone` / `phoneRaw` removed from `src/data/cv.json`, `Footer.astro`, and terminal `contact`; footer simplified (removed `PyPI` link and `Built with Astro (static HTML/CSS)`).
* **SEO & deployment additions not in initial draft:** Added `site: 'https://akhbarulhadi.github.io'` in `astro.config.mjs`, JSON-LD (`WebSite` + `Person`), `canonical`, `robots`, `author`, OpenGraph, and `twitter:card` in `BaseLayout.astro`, plus `public/robots.txt`, `public/sitemap.xml`, `.github/workflows/deploy.yml`, and `.gitignore` (excluding `CV-Akhbarul Hadi-Eng.pdf` and internal draft markdown files).
* **Unverified post-deploy checks:** Live visual check on `https://akhbarulhadi.github.io/`, print preview (`Ctrl+P`), Google Rich Results Test, and Lighthouse audit (`>= 98`).
