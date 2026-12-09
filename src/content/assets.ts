/**
 * Asset inventory. Every image used on the site is listed here with its original source.
 * `npm run assets:fetch` downloads originals into /public/images/<dir>/<file>. Once a local
 * file exists, it is served from /public; otherwise the original URL is used (next/image remote).
 * See docs/asset-inventory.md for usage per page.
 */
import fs from 'node:fs';
import path from 'node:path';

const MPL = 'https://moroccanprivatelabel.com';
const MO = 'https://www.moroccanorganica.com';

export const assets = {
  // Photography — current moroccanprivatelabel.com
  'hero-products': { remote: `${MPL}/privet_label12.jpg`, local: 'hero/rose-argan-ghassoul-products.jpg', w: 1080, h: 773 },
  'ghassoul-powder': { remote: `${MPL}/Rhassoul-clay-for-hair.jpeg`, local: 'ingredients/ghassoul-clay-powder.jpeg', w: 1280, h: 1280 },
  'rose-petals': { remote: `${MPL}/rose-damascena.jpg`, local: 'ingredients/damask-rose-petals.jpg', w: 1200, h: 782 },
  'herbal-powders': { remote: `${MPL}/Herbal%20Powders.jpg`, local: 'ingredients/sidr-herbal-powder.jpg', w: 1600, h: 1600 },
  // Photography — sister site moroccanorganica.com (same owner; confirm usage rights)
  'argan-nuts': { remote: `${MO}/images/slider/hero-authentic-argan-oil.webp`, local: 'ingredients/argan-nuts.webp', w: 1600, h: 1033 },
  'packaging-argan': { remote: `${MO}/images/private-label-argan.webp`, local: 'packaging/private-label-argan-bottles.webp', w: 1024, h: 979 },
  'brand-hand-bottle': { remote: `${MO}/moroccan-beauty-organic-home.webp`, local: 'packaging/branded-dropper-bottle.webp', w: 1200, h: 1600 },
  'sourcing-powders': { remote: `${MO}/images/contact/bulk-ingredients.webp`, local: 'manufacturing/ingredient-preparation.webp', w: 800, h: 600 },
  'cooperative': { remote: `${MO}/images/slider/moroccan-organica-cooperative%20(1).webp`, local: 'manufacturing/argan-cooperative.webp', w: 500, h: 359 },
  'prickly-pear': { remote: `${MO}/images/slider/slide_4.webp`, local: 'ingredients/prickly-pear-fruit.webp', w: 1600, h: 1200 },
  'ghassoul': { remote: `${MO}/images/slider/slide_5.webp`, local: 'ingredients/ghassoul-clay-pieces.webp', w: 1600, h: 1200 },
  'black-soap': { remote: `${MO}/images/slider/slide_6.webp`, local: 'ingredients/beldi-black-soap.webp', w: 1600, h: 1200 },
  // Payment logos
  'pay-attijariwafa': { remote: `${MPL}/paiment/tijaribank-CyQ7iWCF.png`, local: 'brand/payment/attijariwafa-bank.png', w: 866, h: 118 },
  'pay-westernunion': { remote: `${MPL}/paiment/western_union-afuj15mZ.png`, local: 'brand/payment/western-union.png', w: 2002, h: 1504 },
  'pay-moneygram': { remote: `${MPL}/paiment/moneygram-BN2soUzT.png`, local: 'brand/payment/moneygram.png', w: 3242, h: 773 },
  'pay-wise': { remote: `${MPL}/paiment/wise-CDRBIob1.png`, local: 'brand/payment/wise.png', w: 250, h: 250 },
  'pay-cards': { remote: `${MPL}/paiment/credit-D4yyv65K.webp`, local: 'brand/payment/visa-mastercard.webp', w: 1024, h: 240 },
  'pay-stripe': { remote: `${MPL}/paiment/strip.png`, local: 'brand/payment/stripe.png', w: 259, h: 194 },
  // Shipping logos
  'ship-fedex': { remote: `${MPL}/paiment/fedex-BPDEtcD8.png`, local: 'brand/shipping/fedex.png', w: 176, h: 50 },
  'ship-aramex': { remote: `${MPL}/paiment/aramex-NPDjWJYT.webp`, local: 'brand/shipping/aramex.webp', w: 700, h: 200 },
  'ship-tnt': { remote: `${MPL}/paiment/tnt-HB_yEt_-.png`, local: 'brand/shipping/tnt.png', w: 960, h: 348 },
  'ship-ems': { remote: `${MPL}/paiment/ems-CeMVeVVZ.png`, local: 'brand/shipping/ems.png', w: 700, h: 394 },
  'ship-chronopost': { remote: `${MPL}/paiment/chronopost-CdHjiacQ.png`, local: 'brand/shipping/chronopost.png', w: 339, h: 77 },
  'ship-dhl': { remote: `${MPL}/paiment/dhl-Bx-hn9IH.png`, local: 'brand/shipping/dhl.png', w: 960, h: 297 },
} as const;

export type AssetKey = keyof typeof assets;

export type ResolvedImage = { src: string; width: number; height: number };

const cache = new Map<string, ResolvedImage>();

/** Server-only: resolve to the local copy when present, else the original URL. */
export function img(key: AssetKey): ResolvedImage {
  const hit = cache.get(key);
  if (hit) return hit;
  const a = assets[key];
  const localPath = path.join(process.cwd(), 'public', 'images', a.local);
  const src = fs.existsSync(localPath) ? `/images/${a.local}` : a.remote;
  const r = { src, width: a.w, height: a.h };
  cache.set(key, r);
  return r;
}

export function absoluteImage(key: AssetKey, siteUrl: string): string {
  const r = img(key);
  return r.src.startsWith('http') ? r.src : `${siteUrl}${r.src}`;
}
