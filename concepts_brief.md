# Personal Portfolio Website — Akhbarul Hadi

* **Author:** Akhbarul Hadi
* **Date:** 2026-12-28

## Overview

A lightweight, fast-loading personal portfolio website in English aimed at recruiters evaluating candidates for general Software Engineer roles. It presents the full contents of `CV-Akhbarul Hadi-Eng.pdf`—experience, 8+ projects with live/GitHub/PyPI links, categorized technical skills, education (Politeknik Negeri Batam, GPA 3.69/4.00 Cum Laude), and 9 certifications—while giving subtle visual emphasis to the Schneider Electric Manufacturing Batam internship and the `django-realtime-events` PyPI package.

## Analysis

* **Static Build vs. Runtime SQLite (Contradiction & Trade-off):**
  CV data changes rarely and is read-only for visitors. Shipping a runtime SQLite database for static CV text adds server requirements, hosting constraints, and request latency without improving the recruiter experience. Using build-time data (`src/data/cv.json` compiled by **Astro** or pure HTML/CSS) gives 0 ms database overhead and allows free CDN hosting. SQLite should be reserved strictly for optional write paths (such as a contact form submission store or lightweight view counter) if added later.
* **Framework Weight:**
  Shipping a client-side SPA runtime (Next.js/React/Vue) for mostly static content adds unnecessary JavaScript bundle size. **Astro** (static HTML output, 0 KB JS by default, optional islands for small interactions) or plain semantic HTML/CSS with minimal vanilla JS (<1 KB) meets the lightest-framework constraint directly.
* **Full CV Completeness vs. Recruiter 30-Second Scan (Inventive Contradiction):**
  Displaying all 8+ projects with equal card weight causes scroll fatigue. Using a **tiered layout** resolves both goals: all items remain in the DOM (so Ctrl+F, SEO, and print work with nothing hidden), while 3–4 featured projects sit expanded at the top and the remaining projects sit in a compact scannable grid.
* **Subtle Emphasis without Imbalance:**
  Rather than oversized banners, elevate the two target items through positioning and quiet metadata chips: Schneider Electric at the top of Experience (with metric-driven bullets), and `django-realtime-events` as a Featured project card with a `PyPI` chip and a one-click `pip install django-realtime-events` copy snippet.
* **Compact Auxiliary Sections:**
  Group skills by domain (Languages, Web Frameworks, Frontend & UI, Database, Architecture & APIs, Other Technologies) instead of a flat tag cloud. Display the 9 certifications in a compact two-column list so they add credibility without pushing projects down.
* **Print / Save-as-PDF Parity:**
  Adding a clean `@media print` stylesheet plus a direct `Download CV (PDF)` action in the header ensures recruiters can either view the site or save/grab the original PDF in one click.

## Goals vs. Non-Goals

* **In-Scope Goals (v1):**
  * Full fidelity to `CV-Akhbarul Hadi-Eng.pdf` (all 8+ projects, internship, education, skills, 9 certifications).
  * Verified Live, GitHub, and PyPI links for every item (no placeholder `#` links).
  * Lightest possible bundle and fast page load (Astro static build or pure HTML/CSS, 0 KB JS baseline, inline SVGs, system font stack).
  * Responsive layout across mobile (`375px`), tablet (`768px`), and desktop (`1280px+`) plus clean `@media print` styling.
  * Direct access to Email, GitHub, LinkedIn, PyPI, and `Download CV (PDF)`.
  * Single-source-of-truth data file (`src/data/cv.json`).
* **Out-of-Scope Non-Goals (Proposed for v1):**
  * Runtime CMS or admin dashboard for editing CV entries.
  * Blog or long-form articles.
  * Custom backend server solely to serve static CV content.
  * Interactive embedded mini-games inside the portfolio itself.

## Alternatives Weighed

* **Next.js / React SPA for portfolio rendering:** Rejected because shipping a client-side JS runtime for read-only CV content conflicts with the lightest-framework and fastest-load constraint.
* **Runtime SQLite database for CV content:** Rejected as primary read storage for v1 because static JSON compiled at build time is faster, simpler to host for free on CDN/static hosts, and avoids running a persistent server process. SQLite remains an optional plug-in only if dynamic write features (e.g., contact form storage) are added later.
* **Hidden pagination for 8+ projects:** Rejected because recruiters rely on fast scanning and `Ctrl+F`; a tiered grid keeps every project visible in the DOM without clutter.

## Key Decisions & Staging for Next Steps

* **Recommended Stack:** Astro (static output, zero JS by default) with a single `src/data/cv.json` data file, or pure semantic HTML + CSS + minimal vanilla JS.
* **Section Order:** Header (sticky mini-nav + Download CV) → Hero → Experience (Schneider Electric highlighted) → Projects (Featured row: `django-realtime-events`, Cashier POS, Talent Bridge; Compact grid: remaining 5 projects + optional <1 KB JS filter chips) → Skills Matrix → Education → Certifications (9 items, 2-column) → Footer/Contact.
* **Open Questions for Author Before Drafting/Building:**
  1. Confirm whether v1 stays **100% static** (no SQLite server at runtime) or requires a dynamic feature (e.g., contact form saving to SQLite).
  2. Confirm choice between **Astro** vs. **pure HTML/CSS/vanilla JS**.
  3. Confirm whether to include live/GitHub URLs as provided later when implementing.
