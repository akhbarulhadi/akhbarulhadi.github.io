# 05: Remove dead global CSS and inline style overrides

**What to build:** Clean up the single global stylesheet without splitting it into scoped section blocks: remove unused `.img-fallback` rules and replace inline `style=""` attributes in the projects section and home page with semantic CSS classes so layout and spacing stay in one place.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Unused `.img-fallback` rule is removed from the global stylesheet.
- [ ] Inline `style=""` attributes identified in the projects section and home page are replaced with stylesheet classes.
- [ ] Visual layout and responsive appearance remain unchanged across desktop and mobile.
- [ ] `npm run build` passes.
