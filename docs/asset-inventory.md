# Asset inventory

All images are declared in `src/content/assets.ts`. Run `npm run assets:fetch` on a machine with normal internet access to download every original into `public/images/…`; the site then serves the local copies automatically (no code change). Until then, images load from their original URLs via `next/image`.

## Recovered from moroccanprivatelabel.com (current site)

| Key | Original file | Size | Local path | Used on |
|---|---|---|---|---|
| hero-products | /privet_label12.jpg | 1080×773 | hero/rose-argan-ghassoul-products.jpg | Home hero slide 1, Home & PL "facial skincare" tile, Contact, Blog "start-brand", default OG image |
| ghassoul-powder | /Rhassoul-clay-for-hair.jpeg | 1280×1280 | ingredients/ghassoul-clay-powder.jpeg | Hair care collection |
| rose-petals | /rose-damascena.jpg | 1200×782 | ingredients/damask-rose-petals.jpg | Benefits hero, Home ingredients, Benefits rose water |
| herbal-powders | /Herbal Powders.jpg | 1600×1600 | ingredients/sidr-herbal-powder.jpg | Traditional powders (cropped to the lower photo area, banner text excluded), Benefits sidr |
| pay-* (6) | /paiment/… | various | brand/payment/… | Footer, Private Label shipping section |
| ship-* (6) | /paiment/… | various | brand/shipping/… | Footer, Private Label shipping section |

## From moroccanorganica.com (sister site, same owner — confirm usage rights)

| Key | Original file | Size | Local path | Used on |
|---|---|---|---|---|
| argan-nuts | /images/slider/hero-authentic-argan-oil.webp | 1600×1033 | ingredients/argan-nuts.webp | Home hero slide 2, botanical oils, Benefits argan, Blog "argan-line" |
| packaging-argan | /images/private-label-argan.webp | 1024×979 | packaging/private-label-argan-bottles.webp | Home hero slide 3, Home packaging, PL hero, Blog "private-vs-white", CTA bands |
| brand-hand-bottle | /moroccan-beauty-organic-home.webp | 1200×1600 | packaging/branded-dropper-bottle.webp | Home intro, PL packaging, Blog "packaging" |
| sourcing-powders | /images/contact/bulk-ingredients.webp | 800×600 | manufacturing/ingredient-preparation.webp | Blog "supplier" |
| cooperative | /images/slider/moroccan-organica-cooperative (1).webp | 500×359 | manufacturing/argan-cooperative.webp | PL quality section, Blog "documents" (low resolution — replace) |
| prickly-pear | /images/slider/slide_4.webp | 1600×1200 | ingredients/prickly-pear-fruit.webp | Benefits, Blog "prickly-pear" |
| ghassoul | /images/slider/slide_5.webp | 1600×1200 | ingredients/ghassoul-clay-pieces.webp | Hammam collection, Benefits ghassoul |
| black-soap | /images/slider/slide_6.webp | 1600×1200 | ingredients/beldi-black-soap.webp | Body care collection, Benefits black soap, Blog "hammam" |

## Deliberately NOT reused

| File | Reason |
|---|---|
| /argan oil.jpg, /organic-prickly-pear-seed-oil-wholesale.jpg, /black soap.jpg (current site) | Promotional banners with "Bulk Buy & Save", wholesale messaging, MoroccanOrganica branding and USDA/AB/**FDA** badges. An FDA badge on a cosmetic implies an approval that does not exist; wholesale messaging conflicts with this site's positioning. |
| /favicon.ico (current site) | It is the default Vercel triangle, not a brand asset. Replaced by `src/app/icon.svg` (emblem from the new wordmark). |
| moroccanorganica slide_7 (IBC totes with ECOCERT/USDA overlay), slide_3 (trucks) | Wholesale/bulk imagery, certification logos baked into the image. |

## Logo
No logo file exists on the current site — the header logo was plain text ("MoroccanPrivate Label"). The new site formalises it as a typographic wordmark (Manrope Light/Bold) with a geometric emblem inspired by the Moroccan eight-point star (`src/components/ui/Wordmark.tsx`). Replace with a professionally designed logo when available.

## Photography gaps (recommended shoot list)
1. Private-label range shot: 6–8 finished products in client-style packaging on a neutral background (hero, packaging).
2. Packaging formats: dropper bottles, spray bottles, jars, tubs — individually, for the packaging section.
3. Lab / filling line / quality control (supports "in-house lab" claim visually).
4. Prickly pear seed oil product shot; nila, sidr, indigo powders (no text overlays).
5. Hammam ritual set and spa use.
6. 16:9 editorial images for each blog article (currently re-using ingredient photography).
