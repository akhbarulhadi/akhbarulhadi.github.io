# 04: Generate SEO files and canonical URLs from Astro.site

**What to build:** Eliminate the hardcoded site URL duplicated across five files by deriving canonical/Open Graph URLs in the base layout and home page from `Astro.site`, and replacing static `public/robots.txt` and `public/sitemap.xml` with prerendered static Astro endpoints that output identical crawlable files at `/robots.txt` and `/sitemap.xml` with a fresh build-time `lastmod`.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Static `public/robots.txt` and `public/sitemap.xml` are removed.
- [ ] Prerendered static endpoints produce `dist/robots.txt` and `dist/sitemap.xml` during `npm run build` using `Astro.site`.
- [ ] Base layout and home page read `Astro.site` instead of hardcoding `https://akhbarulhadi.github.io`.
- [ ] Built `robots.txt` references the sitemap URL and built `sitemap.xml` is valid XML with a build-generated `lastmod` date.
- [ ] `npm run build` passes.
