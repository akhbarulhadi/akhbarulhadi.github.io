# 04: Generate SEO files and canonical URLs from Astro.site

**What to build:** Eliminate the hardcoded site URL duplicated across five files by deriving canonical/Open Graph URLs in the base layout and home page from `Astro.site`, and replacing static `public/robots.txt` and `public/sitemap.xml` with prerendered static Astro endpoints that output identical crawlable files at `/robots.txt` and `/sitemap.xml` with a fresh build-time `lastmod`.

**Blocked by:** None (can start immediately)

**Status:** done

- [x] Static `public/robots.txt` and `public/sitemap.xml` are removed.
- [x] Prerendered static endpoints produce `dist/robots.txt` and `dist/sitemap.xml` during `npm run build` using `Astro.site`.
- [x] Base layout and home page read `Astro.site` instead of hardcoding `https://akhbarulhadi.github.io`.
- [x] Built `robots.txt` references the sitemap URL and built `sitemap.xml` is valid XML with a build-generated `lastmod` date.
- [x] `npm run build` passes.
