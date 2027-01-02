# 03: Split monolithic inline client script into safe bundled modules

**What to build:** Replace the 260-line inline script on the home page with focused, bundled TypeScript modules for theme toggling, overlays (project quick-view drawer and image lightbox), interactive helpers (clipboard copy, spotlight, scroll reveal), and the mini terminal + command palette. Remove dead category filter logic, ship only the minimal client JSON payload from the portfolio module, keep only the tiny synchronous `<head>` theme-init script to prevent FOUC, and replace `innerHTML` string interpolation of user/data text with safe DOM APIs (`textContent`).

**Blocked by:** 02: Deepen portfolio data behind a single typed module

**Status:** ready-for-agent

- [ ] No monolithic inline feature script remains on the home page; interactions run via bundled TypeScript modules.
- [ ] Dead `[data-filter]` logic is deleted.
- [ ] Client receives only the minimal payload needed for interactive features (no unused `experience`, `education`, or `certifications` branches).
- [ ] User-entered terminal input (e.g. `<img src=x onerror=alert(1)>`) renders as plain text, not HTML.
- [ ] Drawer, lightbox, theme toggle with View Transition, clipboard copy, spotlight, scroll reveal, terminal, and command palette (`Ctrl+K`) all work as before with no FOUC on reload.
- [ ] `npm run check` and `npm run build` pass.
