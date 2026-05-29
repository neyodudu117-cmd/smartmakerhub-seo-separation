# SmartMaker Hub — SEO Entity Separation Report
**Date:** 2026-05-29  
**Executed by:** Claude Code CTO

---

## Root Cause

Both `smartmakerhub.com` and `smartmakerhub.co.uk` were being treated as the same entity by Google. The previous SEO fixes (April 2026) correctly applied UK geo tags to the `.co.uk` file, but every canonical URL, Open Graph URL, JSON-LD schema URL, sitemap entry, and robots.txt reference still pointed to `smartmakerhub.com`. This told Google: "the `.co.uk` site is just a copy of `.com`" — triggering entity merging and authority dilution.

---

## Changes Made

### 1. `smartmakerhub-seo-fixes/public/` — Fixed for `.co.uk`

| File | What changed |
|------|-------------|
| `index.html` | All `smartmakerhub.com` URLs → `smartmakerhub.co.uk` (canonical, DC.identifier, OG, Twitter, JSON-LD). Added "UK" to title, entity name in JSON-LD, OG site_name. Description updated: "free for UK creators". Added `og:locale: en_GB` and `lang="en-GB"` on html tag. Added `WebSite` schema with `@id`. Added `@id` to Organization and WebApplication for entity disambiguation. Organization now has UK address (`addressCountry: GB`) and `areaServed: GB`. |
| `sitemap.xml` | `<loc>` changed from `smartmakerhub.com` to `smartmakerhub.co.uk`. Added `/pricing`, `/about`, `/contact` URLs. |
| `robots.txt` | Sitemap reference changed from `smartmakerhub.com/sitemap.xml` to `smartmakerhub.co.uk/sitemap.xml`. |

### 2. `smartmakerhub-com-seo/public/` — NEW, for `.com`

New folder created with three files for the `.com` deployment:

| File | Key signals |
|------|-------------|
| `index.html` | All URLs: `smartmakerhub.com`. No UK geo tags. `og:locale: en_US`. JSON-LD entity name: "SmartMaker Hub" (no UK suffix). `areaServed: Worldwide`. `priceCurrency: USD`. `inLanguage: en`. Separate `@id` namespace (`#organization`, `#webapp`, `#website`). |
| `sitemap.xml` | All URLs: `smartmakerhub.com`. |
| `robots.txt` | Sitemap: `smartmakerhub.com/sitemap.xml`. |

### 3. `smartmakerhub-pages/src/` — React source domain-awareness

| File | What changed |
|------|-------------|
| `src/lib/domain.ts` | **New file.** Detects `.co.uk` vs `.com` at runtime via `window.location.hostname`. Exports `supportEmail`, `baseUrl`, `siteName`, `termsUrl`. |
| `src/pages/Terms.tsx` | Replaced hardcoded `smartmakerhub.com` and `support@smartmakerhub.com` with `domain.termsUrl` and `domain.supportEmail`. |
| `src/pages/Contact.tsx` | Replaced hardcoded `support@smartmakerhub.com` with `domain.supportEmail`. |

---

## What Google Will Now See

| Signal | `.co.uk` | `.com` |
|--------|---------|--------|
| Canonical | `smartmakerhub.co.uk/` | `smartmakerhub.com/` |
| OG URL | `smartmakerhub.co.uk/` | `smartmakerhub.com/` |
| JSON-LD `@id` | `smartmakerhub.co.uk/#organization` | `smartmakerhub.com/#organization` |
| JSON-LD name | SmartMaker Hub UK | SmartMaker Hub |
| JSON-LD areaServed | GB | Worldwide |
| priceCurrency | GBP | USD |
| Geo tags | Cambridge, England (GB-CAM) | None (global) |
| `lang` attribute | `en-GB` | `en` |
| Sitemap | `smartmakerhub.co.uk/sitemap.xml` | `smartmakerhub.com/sitemap.xml` |
| Cross-links | None | None |

---

## How to Deploy

### For `smartmakerhub.co.uk`
Use the files in `smartmakerhub-seo-fixes/public/`:
- Replace `public/index.html` in the Lovable/Netlify/Vercel deployment for `.co.uk`
- Replace `public/sitemap.xml`
- Replace `public/robots.txt`
- Apply React source changes from `smartmakerhub-pages/src/` (Terms, Contact, domain.ts)

### For `smartmakerhub.com`
Use the files in `smartmakerhub-com-seo/public/`:
- Replace `public/index.html` in the deployment for `.com`
- Replace `public/sitemap.xml`
- Replace `public/robots.txt`
- The React source `domain.ts` will auto-detect `.com` and show the correct email

---

## Notes for Neyo

- No aggressive renaming was done. The `.co.uk` entity is now called "SmartMaker Hub UK" in all SEO metadata — this is the minimum needed to prevent Google merging. The app itself still says "SmartMaker Hub" to users.
- There are no cross-links between the two domains in any of the SEO files. If you ever add a cross-link (e.g. "Also available at smartmakerhub.co.uk"), it must use `rel="nofollow"` to avoid passing PageRank between entities.
- The `sameAs` field was intentionally NOT added to either JSON-LD. Adding `sameAs` would tell Google the two sites are the same entity — the opposite of what we want.
- Sitemap now includes `/pricing`, `/about`, and `/contact` for both domains — these are public pages that should be indexed.
- Google Search Console: submit the new sitemaps for each domain separately after deployment.
