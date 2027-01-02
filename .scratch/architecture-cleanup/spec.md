# Architecture Cleanup & Deepening Spec

**Status:** ready-for-agent

## Problem Statement

As the portfolio site evolves, understanding or modifying a single feature requires chasing duplicated assumptions across untyped data, inline browser scripts, static SEO files, and a monolithic stylesheet. Unverified data drift, unescaped HTML injection sinks, dead code from a prior redesign, and hardcoded site/profile facts make future edits fragile and harder to verify automatically.

## Solution

Deepen the portfolio's core seams without changing its visual design or intentionally hidden screenshots (ADR-0001): expose `cv.json` through one typed portfolio module, split the monolithic inline client script into small bundled TypeScript modules with safe DOM rendering, derive SEO metadata and static crawl files from Astro's configured site URL, trim dead CSS and inline style overrides, and add `astro check` so type errors are caught before deployment.

## User Stories

1. As a portfolio maintainer, I want a single typed portfolio module as the source of truth for profile, experience, projects, skills, education, and certifications, so that every section stays consistent without duplicating interfaces.
2. As a portfolio maintainer, I want unused and drifted fields removed from the portfolio schema and section interfaces, so that the module interface reflects only data the site actually uses.
3. As a portfolio maintainer, I want terminal identity output (`whoami`) and command palette install commands derived from the portfolio module, so that updating profile or project data updates interactive tools automatically.
4. As a site visitor, I want theme toggling with View Transitions to work identically without flashing the wrong theme on initial page load, so that switching between dark and light mode feels seamless.
5. As a site visitor, I want the interactive mini terminal, project quick-view drawer, image lightbox, clipboard copy, cursor spotlight, scroll reveal, and command palette to behave the same as before, while safely rendering user-entered text without HTML injection risks.
6. As a portfolio maintainer, I want dead client-side filter logic removed, so that there is no stale code referencing removed markup.
7. As a portfolio maintainer, I want only the minimal profile and project fields serialized to the browser for interactive features, so that unused resume branches are not shipped unnecessarily in the client payload.
8. As a search engine crawler, I want `robots.txt` and `sitemap.xml` served as static files at their standard root URLs with canonical URLs matching the configured site and a fresh build-time `lastmod` date, so that indexing remains accurate without manual edits.
9. As a portfolio maintainer, I want canonical and Open Graph URLs in layouts and pages derived from the configured Astro site URL, so that changing the domain requires editing only one place.
10. As a portfolio maintainer, I want dead stylesheet rules removed and inline style overrides replaced with stylesheet rules, so that styling stays predictable and easier to update.
11. As a portfolio maintainer, I want unready project screenshots to remain intentionally hidden via the `-none` filename suffix and `onerror` fallback to the default placeholder image (per ADR-0001), so that unfinished visuals are not shown publicly.
12. As a portfolio maintainer, I want a single `check` script running `astro check`, so that type mismatches across `.astro` modules and bundled TypeScript modules fail loudly before deployment.

## Implementation Decisions

- **Typed portfolio module**: Introduce a single TypeScript module wrapping the JSON data source with strict types and derived helpers for profile metadata, terminal summary text, command palette install command, and a minimal client-safe payload containing only what interactive browser modules read. Remove drifted/unused fields: `cvPdfPath`, `pypiUrl`, `linkedinLabel`, `education.gpa`, and `projects[].featured`.
- **Bundled client modules**: Replace the monolithic inline script with focused, type-checked bundled TypeScript modules covering theme toggle/persistence, overlays (project quick-view drawer and image lightbox), interactive helpers (clipboard copy, spotlight, scroll reveal), and terminal + command palette. Remove dead category filter logic (`[data-filter]`). Keep only the minimal synchronous `<head>` theme-init snippet in the base layout to prevent flash of wrong theme.
- **Safe DOM rendering**: Replace `innerHTML` string interpolation in the terminal, drawer, and command palette with `textContent` and explicit DOM element builders so raw user input is never parsed as HTML.
- **Single SEO URL seam**: Remove static hand-maintained `robots.txt` and `sitemap.xml` files from the public directory and generate them via static Astro prerendered endpoints reading `Astro.site`. Update the base layout and home page to read `Astro.site` rather than hardcoding the site URL.
- **Minimal CSS cleanup**: Keep a single global stylesheet, delete unused `.img-fallback` rules, and replace inline `style=""` attributes in the project grid and home page with semantic CSS classes. Do not split section styles into scoped blocks or merge shallow section modules in this pass.
- **Respect ADR-0001**: Do not rename `cashier-pos-none.jpeg` / `bridge-none.png` or change the `onerror` placeholder behavior in the projects section.
- **Build-time type checking**: Add `@astrojs/check` and `typescript` as `devDependencies` with a `"check": "astro check"` script.

## Testing Decisions

- **Good verification**: Verify external behavior and build-time contracts (type checks, generated static output, interactive DOM flows) rather than internal helper structure.
- **Automated seams**:
  - `npm run check` (`astro check`) validates all `.astro` interfaces against the typed portfolio module and checks all bundled client TypeScript modules.
  - `npm run build` validates static prerendering, including generated `robots.txt` and `sitemap.xml` containing the canonical site URL and valid XML/text output.
- **Manual/browser smoke verification**: After build/preview, confirm dark/light theme toggle (no FOUC), terminal commands including HTML-like input (rendered as plain text, not executed), command palette (`Ctrl+K`), quick-view drawer, lightbox, clipboard copy, and `onerror` fallback on hidden screenshots.

## Out of Scope

- Changing or renaming unready project screenshots (`cashier-pos-none.jpeg`, `bridge-none.png`) or replacing the `onerror` fallback pattern (covered by ADR-0001).
- Co-locating section CSS into scoped `<style>` blocks across all Astro modules.
- Refactoring or merging the small resume section modules (Experience, Education, Certifications, Skills, Footer).
- Redesigning UI layout, typography, colors, or copy.
- Adding a runtime validation library or Astro Content Collections migration.

## Further Notes

- Documented trade-off: [0001-hide-unready-project-screenshots-via-onerror.md](../../docs/adr/0001-hide-unready-project-screenshots-via-onerror.md).
- Keep the existing `dist/` output structure identical for search engines (`robots.txt` and `sitemap.xml` served at root).
