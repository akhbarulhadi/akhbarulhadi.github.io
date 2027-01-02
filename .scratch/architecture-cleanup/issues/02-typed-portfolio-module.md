# 02: Deepen portfolio data behind a single typed module

**What to build:** Replace scattered hand-rolled section prop interfaces and drifted fields with a single typed portfolio module that wraps the CV JSON data, removes unused fields (`cvPdfPath`, `pypiUrl`, `linkedinLabel`, `education.gpa`, `projects[].featured`), exposes derived values for profile/terminal/command palette, and provides a minimal client-safe payload. Preserve the intentional screenshot filename mismatch per ADR-0001.

**Blocked by:** 01: Add automated Astro type checking

**Status:** ready-for-agent

- [ ] All section modules and the home page consume types and data from the single portfolio module instead of declaring duplicate local prop interfaces.
- [ ] Drifted/unused fields (`cvPdfPath`, `pypiUrl`, `linkedinLabel`, `education.gpa`, `projects[].featured`) are removed from the data and interfaces.
- [ ] Terminal `whoami` text and command palette install command values are derived from the portfolio module rather than hardcoded duplicates.
- [ ] Unready project screenshot filenames (`-none` suffix in `public/images/`) and `onerror` fallback remain untouched per ADR-0001.
- [ ] `npm run check` and `npm run build` pass.
