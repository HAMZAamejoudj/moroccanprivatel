# Implementation & QA report — 8 December 2026

## What was built
- **5 main pages** (Home, Private Label, Benefits, Blog, Contact) + article template, Privacy Policy, Legal Notice, localized 404.
- **4 languages** (EN default, FR, AR with RTL, ES): 15 page types × 4 = **60 indexable URLs**, all statically prerendered.
- **8 launch articles** × 4 languages (32 articles, 1,500–1,800 words each in English), with tables, FAQs, contextual internal links and verified official references (EUR-Lex, FDA MoCRA, GOV.UK SCPN, European Commission).
- **Inquiry system**: Zod validation (client + server), honeypot, minimum fill time, per-IP rate limit, Web3Forms delivery; success shown only on confirmed delivery.
- **SEO/GEO**: unique localized titles/descriptions, self-canonicals, reciprocal hreflang + x-default, multilingual XML sitemap with alternates, robots.txt (production only), Organization / WebSite / WebPage / Service / BreadcrumbList / FAQPage / BlogPosting JSON-LD (no Product/Offer/Review markup), 308 redirects for legacy paths, staging `noindex` by default.

## Checks run (final production build)

| Check | Result |
|---|---|
| `next build` | ✅ Compiled; 66 static pages generated |
| `tsc --noEmit` (with `next typegen`) | ✅ 0 errors |
| `eslint .` (next/core-web-vitals + typescript) | ✅ 0 errors, 0 warnings |
| Content integrity (`npm run check:content`) | ✅ 8 articles × 4 locales: identical heading/table/link structure |
| All 60 sitemap URLs: HTTP 200 | ✅ |
| Canonical = self URL | ✅ 60/60 |
| hreflang en/fr/ar/es/x-default present, self-referencing, reciprocal and in sitemap | ✅ 60/60 |
| `<html lang>` / `dir="rtl"` for Arabic | ✅ |
| Exactly one H1 per page | ✅ |
| JSON-LD parses | ✅ all blocks |
| Duplicate `<title>` across site | ✅ none |
| Unreplaced placeholders in visible HTML | ✅ none |
| 404s (`/nope`, `/fr/nope`, unknown article, wrong-locale slug) | ✅ 404 |
| Redirects (`/products`, `/wholesale`, `/ingredients`, `/about`, `/en/*`) | ✅ 308 to the right page |
| Horizontal overflow, 60 URLs × 360/390/820 px | ✅ none (fixed an RTL honeypot overflow and two grid min-width issues) |
| Language switcher keeps the equivalent page, incl. translated article slugs | ✅ |
| Form: empty submit → 8 accessible errors, focus moved to first invalid field | ✅ |
| Form: no access key → explicit "not available" + email/WhatsApp, no false success | ✅ |
| Form: Web3Forms success (mocked) → confirmation; payload contains all fields | ✅ |
| Form: Web3Forms failure (mocked) → error, success never shown | ✅ |
| Server gate: honeypot / missing timing → rejected; invalid payload → 422 with field codes | ✅ |
| Browser console errors | ✅ none |

## Lighthouse 12 (production build, local server)
Measured in a sandbox that cannot reach the photo hosts. Stand-in images with the original dimensions were placed in `public/images` for the measurement, then removed. Mobile uses Lighthouse's default simulated slow-4G and 4× CPU throttling. Results in a shared container vary between runs by roughly ±10 performance points.

| Page | Device | Perf | A11y | Best pr. | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| / | mobile | 96 | 100 | 100 | 100 | 2.7 s | 0 | 70 ms |
| / | desktop | 100 | 100 | 100 | 100 | 0.7 s | 0 | 0 ms |
| /private-label | mobile | 95 | 100 | 100 | 100 | 2.3 s | 0 | 200 ms |
| /private-label | desktop | 100 | 100 | 100 | 100 | 0.7 s | 0 | 0 ms |
| /benefits | mobile | 98 | 100 | 100 | 100 | 2.3 s | 0 | 100 ms |
| /benefits | desktop | 100 | 100 | 100 | 100 | 0.6 s | 0 | 0 ms |
| /blog | mobile | 95 | 100 | 100 | 100 | 2.5 s | 0 | 170 ms |
| /blog | desktop | 100 | 100 | 100 | 100 | 0.7 s | 0 | 0 ms |
| /contact | mobile | 96 | 100 | 100 | 100 | 2.3 s | 0 | 170 ms |
| /contact | desktop | 100 | 100 | 100 | 100 | 0.6 s | 0 | 0 ms |
| article (EN) | mobile | 96 | 100 | 100 | 100 | 2.7 s | 0 | 100 ms |
| article (EN) | desktop | 100 | 100 | 100 | 100 | 0.6 s | 0 | 10 ms |
| /fr/marque-privee | mobile | 93 | 100 | 100 | 100 | 2.3 s | 0 | 270 ms |
| /es/beneficios | mobile | 98 | 100 | 100 | 100 | 2.1 s | 0 | 120 ms |
| /ar | mobile | 82 | 100 | 100 | 100 | 3.8 s | 0 | 300 ms |
| /ar | desktop | 99 | 100 | 100 | 100 | 0.8 s | 0 | 10 ms |
| /ar/private-label | mobile | 79–88 | 100 | 100 | 100 | 2.9–3.6 s | 0 | 320–480 ms |

**Reading the results:** desktop is at 0.6–0.8 s LCP everywhere. Mobile LCP is 2.1–2.7 s for EN/FR/ES, at or near the 2.5 s target under deliberately harsh throttling. CLS is 0 throughout. **Arabic mobile is slower (≈3–3.8 s lab LCP)** because Arabic needs its own web fonts (~87 KB), which compete with the hero photo on a 1.6 Mbps simulated link. Mitigations already applied:
- Arabic fonts are self-hosted with an Arabic-only `unicode-range`, so EN/FR/ES pages never download them.
- They are preloaded only on `/ar` pages.
- Weights are reduced to 2 files.
- CSS is inlined, so it is not render-blocking.

After launch, judge with real-user field data (Search Console → Core Web Vitals / CrUX), which reflects actual devices and networks.

INP cannot be measured in a lab run. TBT, its lab proxy, stays low, and the only client-side JavaScript is the header, slider, blog filter and form.

## Fixes made during QA
1. RTL horizontal overflow on pages with the form (honeypot positioned at `left:-9999px` becomes scrollable in RTL) → clipped instead.
2. Grid columns without `min-w-0` overflowing at 360 px (Contact, FR Private Label long button label) → fixed; buttons may now wrap.
3. Invalid `<dl>` structures (a11y 92–94 → 100); logo accessible-name mismatch.
4. Language switcher linked `/en/...` (redirect hop) → now links canonical URLs directly.
5. Collections grid orphan tile on desktop → 2 + 4 layout.
6. Hammam article "Step 1 to Step 5" wording vs a six-step ritual → corrected in all 4 languages.
7. Mobile document table → stacked layout.

## Not verifiable in this environment (do on your machine / staging)
- Real photographs: the sandbox could not download them. Run `npm run assets:fetch`. Screenshots in `docs/screenshots/` show **striped placeholders where photos go**.
- A real Web3Forms delivery (needs your access key): send one test inquiry after deployment.
- Real-device testing on iOS Safari (backdrop-filter glass is supported; a solid fallback is in place).
- Search Console: submit `https://moroccanprivatelabel.com/sitemap.xml` and monitor indexing of the four language versions.

## Deployment checklist
1. `npm install && npm run assets:fetch`
2. Set env vars on the host: `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SITE_ENV=production` (production only), `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`.
3. Redirect `www.moroccanprivatelabel.com` → `moroccanprivatelabel.com` (301) at DNS/host.
4. Deploy to a staging URL first (it is automatically `noindex`), review, then promote to production.
5. Send a test inquiry; submit the sitemap in Search Console.
