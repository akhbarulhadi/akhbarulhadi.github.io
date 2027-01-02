# 01: Add automated Astro type checking

**What to build:** Add `@astrojs/check` and `typescript` as development dependencies and expose an `npm run check` script so type errors across Astro modules and TypeScript modules can be verified before deployment.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] `@astrojs/check` and `typescript` are installed as `devDependencies`.
- [ ] `package.json` includes `"check": "astro check"`.
- [ ] Running `npm run check` executes cleanly against the repo (and existing issues, if any, are reported clearly or resolved).
- [ ] `npm run build` still succeeds with no change to generated static output.
