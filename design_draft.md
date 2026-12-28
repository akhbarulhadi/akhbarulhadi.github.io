# Design Document: Personal Portfolio Website — Akhbarul Hadi

* **Author:** Akhbarul Hadi
* **Date:** 2026-12-28
* **Status:** Draft (Complete — ready for review)

## The Problem

Recruiters reviewing candidates for general Software Engineer roles spend roughly 15–30 seconds scanning a profile before deciding whether to shortlist or read further. A raw PDF resume (`CV-Akhbarul Hadi-Eng.pdf`) contains solid breadth—an enterprise internship at Schneider Electric, an open-source PyPI package, and 8+ projects across web, AI, IoT, geospatial, and 2D games—but presents everything as dense, linear text without scannable visual hierarchy, quick copyable proof points, or direct browser previews of live deployments.

Conversely, building a heavy single-page application (SPA) with a runtime database solely to display static CV data creates unnecessary bundle weight, slower page loads, and ongoing hosting complexity.

## Overview

This project builds a lightweight, fast-loading personal portfolio website in English using **Astro** (static HTML output, 0 KB JavaScript by default) backed by a single build-time data file (`src/data/cv.json`). It renders the full contents of `CV-Akhbarul Hadi-Eng.pdf` in a structured, scannable layout with:

* Subtle visual elevation for the **Schneider Electric Manufacturing Batam** internship and the **`django-realtime-events`** open-source PyPI package.
* A **tiered project layout** keeping all 8+ projects visible in the DOM (no hidden pagination) while giving the top 3 featured projects expanded space.
* Clean print/PDF parity (`@media print`) and a one-click `Download CV (PDF)` action in the header.
* Zero runtime database overhead for v1; SQLite is reserved strictly as an optional future plug-in for write paths (e.g., contact form storage).

## Goals

1. **Complete CV Fidelity:** Display every experience entry, all 8+ projects, categorized technical skills, education (Politeknik Negeri Batam, GPA 3.69/4.00 Cum Laude), and all 9 certifications from `CV-Akhbarul Hadi-Eng.pdf`.
2. **Recruiter Scan Speed:** Provide a clear top-to-bottom path so a recruiter can confirm identity, key proof (Schneider Electric + PyPI package), live links, and contact options within 30 seconds.
3. **Minimal Weight & Fast Load:** Ship 0 KB of client-side JavaScript by default, inline small SVG icons, use a system font stack to avoid layout shift, and compile all content to static HTML/CSS at build time.
4. **Verified Links:** Include working Live, GitHub, and PyPI URLs for each project with no dead `#` placeholders.
5. **Responsive & Printable:** Render cleanly across mobile (`375px`), tablet (`768px`), and desktop (`1280px+`) viewports, and print cleanly to PDF via `@media print`.

## Non-Goals

* **Runtime CMS / Admin Dashboard:** Content updates happen by editing `src/data/cv.json` and redeploying.
* **Runtime SQLite Database in v1:** Static JSON compiled at build time replaces any read-only database server.
* **Blog or Long-Form Articles:** Out of scope for v1.
* **Embedded Interactive Mini-Games:** Projects link out to their live deployments instead of embedding heavy game engines in the portfolio.

## Technical Plan

### Architecture Overview

The site uses **Astro** in static output mode (`output: 'static'`). All CV content lives in a single JSON file (`src/data/cv.json`) compiled into plain HTML and CSS at build time. No runtime database or client-side SPA framework is shipped to the browser.

```mermaid
flowchart LR
    CV["CV-Akhbarul Hadi-Eng.pdf"] --> Data["src/data/cv.json"]
    Data --> Astro["Astro Static Build"]
    Styles["src/styles/global.css\n(incl. @media print)"] --> Astro
    Astro --> Dist["dist/ (Static HTML + CSS\n0 KB JS default)"]
    Dist --> CDN["Static Host / CDN\n(Cloudflare Pages / GitHub Pages / Vercel)"]
```

### Section & Component Breakdown

1. **`src/layouts/BaseLayout.astro`** — HTML shell, meta/SEO/OpenGraph tags, system font stack, light/dark color tokens (`prefers-color-scheme`), and global stylesheet import.
2. **`src/components/Header.astro`** — Sticky top bar with owner name, section anchors (`Experience`, `Projects`, `Skills`, `Education`, `Certifications`), and a direct `Download CV (PDF)` link pointing to `public/CV-Akhbarul-Hadi-Eng.pdf`.
3. **`src/components/Hero.astro`** — Name, role (`Software Engineer`), concise 2-line summary, and 1-click links (Email, GitHub, LinkedIn, PyPI, Download CV).
4. **`src/components/Experience.astro`** — Highlights the **Schneider Electric Manufacturing Batam** internship (July 2025 – July 2026) with concise bullet points covering enterprise ASP.NET Core MVC/SQL Server apps, Highcharts.js dashboards, PaddleOCR/ONNX computer vision, and RPA.
5. **`src/components/Projects.astro`** — Renders all 8+ projects in two visual tiers while keeping every entry inside the DOM:
   * *Featured Row (3 expanded cards):* `django-realtime-events` (with `PyPI` chip and a one-click copy snippet for `pip install django-realtime-events`), `Cashier POS & Store Management Platform`, and `Talent Bridge`.
   * *Compact Grid (remaining 5 projects):* `Urban Street Scrapper`, `PERKIMTAN Geoportal`, `Applenesia Academy`, `PANASONIC Change Model Part Management`, and `Supply Controller Mobile App`.
6. **`src/components/Skills.astro`** — Grouped skill matrix (Languages, Web Frameworks, Frontend & UI, Database, Architecture & APIs, Other Technologies).
7. **`src/components/Education.astro`** — Politeknik Negeri Batam, Applied Bachelor in Software Engineering Technology (2022–2026), GPA 3.69 / 4.00 (Cum Laude), and final project title.
8. **`src/components/Certifications.astro`** — Compact two-column list of all 9 certifications with issuer and year.
9. **`src/components/Footer.astro`** — Direct email link, social/repo links, and copyright line.

### Data Model (`src/data/cv.json`)

A single typed JSON file holds all content so future updates require editing one place:

* `profile`: name, title, summary, location, email, phone, github, linkedin, pypi, cvPdfPath
* `experience[]`: company, role, period, location, highlights[], tags[]
* `projects[]`: title, category, period, role, summary, highlights[], stack[], featured (boolean), links ({ live, github, pypi }), installCommand (optional)
* `skills[]`: group, items[]
* `education`: institution, degree, period, gpa, honor, finalProject
* `certifications[]`: title, issuer, year, url

### Progressive Enhancement & Styling

* **CSS:** Plain CSS with custom properties in `src/styles/global.css`. Responsive breakpoints at `375px` (mobile), `768px` (tablet), and `1280px+` (desktop).
* **Print Parity:** `@media print` rules hide the sticky nav and action buttons, switch to high-contrast ink-on-white, and prevent cards from splitting across page breaks.
* **Minimal JS (<1 KB):** Small inline `<script>` only for copying `pip install django-realtime-events` to clipboard (and optional category filter chips on the Projects section). Every section remains fully readable with JavaScript disabled.

### Future SQLite Extension Boundary

No database is deployed in v1. If a write-based feature is added later (such as a contact form submission log or lightweight page-view counter), a small standalone endpoint (e.g., Astro SSR adapter or lightweight Node/Python service) can attach a local SQLite database in WAL mode without modifying `src/data/cv.json` or the static rendering components.

## Alternatives Considered

### Next.js / React SPA for Rendering

* **Description:** Build the portfolio as a client-side React or Next.js application fetching or bundling CV data into a JavaScript runtime.
* **Reason Rejected:** Rejected by author: shipping a client-side JS framework runtime for predominantly read-only CV content increases bundle size, slows initial paint, and adds unnecessary complexity relative to the lightest-framework constraint.

### Runtime SQLite Database for CV Content

* **Description:** Store CV entries in a SQLite database and query them dynamically on every page request.
* **Reason Rejected:** Rejected by author: CV content changes infrequently and is read-only for visitors. A runtime SQLite database requires a persistent server process, adds hosting constraints, and introduces request latency compared to build-time JSON compiled into static HTML/CSS. SQLite remains an optional plug-in solely for future write paths (e.g., contact form storage).

### Hidden Pagination for Projects

* **Description:** Paginate or hide secondary projects behind a "Load More" button or separate routes to shorten the initial page.
* **Reason Rejected:** Rejected by author: recruiters rely on rapid scrolling and browser `Ctrl+F` search to verify specific stacks. Keeping all 8+ projects in the DOM with a tiered layout (3 expanded featured cards + 5 compact grid cards) preserves fast scanning without hiding content.

## Detailed Implementation

### Files to Create or Update

1. **`./package.json`** *(create)* — Declares Astro as the sole build dependency and scripts (`dev`, `build`, `preview`). Keeps dependencies minimal with no UI framework adapters.
2. **`./astro.config.mjs`** *(create)* — Configures `output: 'static'` and sets `site` metadata once the deployment domain is chosen.
3. **`./tsconfig.json`** *(create)* — Uses Astro's strict TypeScript preset for type-checking `src/data/cv.json` imports and component props.
4. **`./public/CV-Akhbarul-Hadi-Eng.pdf`** *(copy from `./CV-Akhbarul Hadi-Eng.pdf`)* — Static copy with a URL-safe filename so the header's `Download CV (PDF)` link works cleanly on all hosts.
5. **`./src/data/cv.json`** *(create)* — Single source of truth transcribed verbatim from `CV-Akhbarul Hadi-Eng.pdf`: profile, Schneider Electric internship, 8+ projects (with `featured` flags and real Live/GitHub/PyPI URLs supplied before launch), grouped skills, Politeknik Negeri Batam education (GPA 3.69/4.00 Cum Laude), and 9 certifications.
6. **`./src/styles/global.css`** *(create)* — Design tokens (light/dark via `prefers-color-scheme`), system font stack, responsive layout rules (`375px`, `768px`, `1280px+`), card styling, focus states for keyboard accessibility, and `@media print` rules for clean PDF output.
7. **`./src/layouts/BaseLayout.astro`** *(create)* — HTML5 document shell with semantic landmarks, SEO/OpenGraph `<meta>` tags, favicon link, and `global.css` import.
8. **`./src/components/Header.astro`** *(create)* — Sticky navigation bar with brand name, in-page section links, and `Download CV (PDF)` action.
9. **`./src/components/Hero.astro`** *(create)* — Top summary block with name, `Software Engineer` role, brief value proposition, and 1-click links (Email, GitHub, LinkedIn, PyPI, Download CV).
10. **`./src/components/Experience.astro`** *(create)* — Renders the Schneider Electric Manufacturing Batam internship (July 2025 – July 2026) with structured highlights and tech chips.
11. **`./src/components/Projects.astro`** *(create)* — Renders the 3 featured project cards (`django-realtime-events` with one-click copy `pip install django-realtime-events` snippet, Cashier POS, Talent Bridge) followed by the compact 5-project grid (`Urban Street Scrapper`, `PERKIMTAN Geoportal`, `Applenesia Academy`, `PANASONIC Change Model Part Management`, `Supply Controller Mobile App`). Includes optional `<1 KB` inline vanilla JS for clipboard copy and category filter chips.
12. **`./src/components/Skills.astro`** *(create)* — Categorized skill clusters matching the CV groups.
13. **`./src/components/Education.astro`** *(create)* — Renders Politeknik Negeri Batam, degree, years, GPA 3.69 / 4.00 (Cum Laude), and final project title.
14. **`./src/components/Certifications.astro`** *(create)* — Compact two-column list displaying all 9 certifications with issuer, year, and credential links.
15. **`./src/components/Footer.astro`** *(create)* — Contact email, social/repository links, and copyright notice.
16. **`./src/pages/index.astro`** *(create)* — Composes `BaseLayout` with all section components in order, reading typed data directly from `src/data/cv.json`.

### Verification Checklist

1. Run `npm run build` and confirm clean static output in `./dist/` with zero client-side framework bundles.
2. Verify every item from `CV-Akhbarul Hadi-Eng.pdf` is present in `./src/data/cv.json` and rendered on the page (all 8+ projects, Schneider Electric internship, GPA 3.69 Cum Laude, 9 certifications).
3. Verify all Live, GitHub, PyPI, LinkedIn, Email, and `Download CV (PDF)` links resolve with no `#` placeholders.
4. Check responsive rendering at `375px`, `768px`, and `1280px+` for zero horizontal overflow.
5. Check print preview (`Ctrl+P`) to confirm clean ink-on-white formatting with no broken card splits.
6. Run Lighthouse audit on the built static page targeting Performance, Accessibility, Best Practices, and SEO >= 98.
