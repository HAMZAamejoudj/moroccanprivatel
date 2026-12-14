# Updated release notes — image and SEO correction

All runtime photography is now bundled locally in `public/images`; `npm run assets:fetch` is a local completeness check and does not download external images. The former hand-and-bottles photo is excluded. See `docs/IMAGE-AND-DOORWAY-REVIEW.md` for the source inventory, limitations and SEO findings. Follow original environment setup instructions below; older asset-fetch descriptions are superseded.

# MoroccanPrivateLabel.com — Next.js website

A four-language (EN / FR / AR / ES) B2B private-label cosmetics site: Home, Private Label, Benefits, Blog (8 articles), Contact and legal pages.

**Stack:** Next.js 16 (App Router, Server Components), React 19, TypeScript, Tailwind CSS 4, next-intl 4 (localized pathnames), Lucide icons, Zod, marked. Fonts are self-hosted: Manrope (Latin) and IBM Plex Sans Arabic.

## Getting started

```bash
npm install
npm run assets:fetch      # downloads all original photos & logos into public/images (run once)
cp .env.example .env.local   # then set NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY
npm run dev               # http://localhost:3000
```

Production:

```bash
npm run build && npm start
```

## Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical origin, `https://moroccanprivatelabel.com` (non-www). Redirect `www` → non-www at your host/DNS. |
| `NEXT_PUBLIC_SITE_ENV` | Set to `production` **only** on the live site. Any other value sends `noindex` headers + meta and a disallow-all robots.txt, so staging/previews are never indexed. |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Web3Forms access key created for `inquiry@moroccanprivatelabel.com`. It is public by design. Without it the form says online submission is unavailable and points to email/WhatsApp — it never fakes success. |

## Where things live

| What | Where |
|---|---|
| Company facts (email, phone, address, MOQ, certifications, payment/shipping) | `src/content/business-facts.ts` — the single source of truth |
| All page copy, per language | `src/content/dictionaries/{en,fr,ar,es}.ts` (TypeScript enforces identical structure) |
| Blog articles | `src/content/articles/index.ts` (slugs, dates, images) + `src/content/articles/{locale}/{key}.ts` (Markdown bodies) |
| Image inventory | `src/content/assets.ts`, documented in `docs/asset-inventory.md` |
| Design tokens (colours, type, glass, buttons) | `src/app/globals.css` |
| Localized URLs | `src/i18n/routing.ts` |
| SEO helpers (canonical, hreflang, OG) / JSON-LD | `src/lib/seo.ts`, `src/lib/jsonld.ts` |
| Inquiry form | `src/components/forms/InquiryForm.tsx` + server gate `src/app/api/inquiry/route.ts` |

### Adding an article
1. Add an entry to `articles` in `src/content/articles/index.ts` (key, category, image, dates, a slug per locale).
2. Create `src/content/articles/{en,fr,ar,es}/<key>.ts`. Internal links use source paths such as `/private-label` or `/blog/<key>`; they are localized automatically.
3. The sitemap, hreflang, blog listing and language switcher pick it up automatically.

## Inquiry form — how delivery works
1. The browser validates (Zod) and shows accessible, localized errors.
2. `POST /api/inquiry` re-validates on the server, checks a honeypot and minimum fill time, and rate-limits per IP.
3. The browser then submits to Web3Forms (their free plan only accepts browser submissions). **Success is shown only when Web3Forms returns `success: true`.** Any failure shows an error with email and WhatsApp alternatives.

Note: the in-memory rate limit is per server instance. On serverless hosting, add a shared store (e.g. Upstash) if spam becomes an issue. Web3Forms also runs its own spam filtering.

## URLs

| Page | EN | FR | ES | AR |
|---|---|---|---|---|
| Home | `/` | `/fr` | `/es` | `/ar` |
| Private Label | `/private-label` | `/fr/marque-privee` | `/es/marca-privada` | `/ar/private-label` |
| Benefits | `/benefits` | `/fr/bienfaits` | `/es/beneficios` | `/ar/benefits` |
| Blog | `/blog` | `/fr/blog` | `/es/blog` | `/ar/blog` |
| Contact | `/contact` | `/fr/contact` | `/es/contacto` | `/ar/contact` |

English is served without a prefix. Visitors are never redirected by browser language: every URL is stable and crawlable, and hreflang tells search engines which version to show.

## Documentation
- `docs/owner-verification.md`: facts and wording to confirm before launch
- `docs/asset-inventory.md`: image sources and usage
- `docs/competitor-seo-report.md`: competitor analysis, content-gap matrix, Google updates, keyword map, editorial roadmap
- `docs/qa-report.md`: build, lint, performance and accessibility results
- `docs/screenshots/`: desktop and mobile captures
