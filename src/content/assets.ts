/** Local-only asset registry. No runtime requests to sister domains or the current production domain. */
export const assets = {
  'hero-products': { local: 'editorial/hero-products-v2.webp', w: 1024, h: 1024, illustrative: true },
  'ghassoul-powder': { local: 'editorial/ghassoul-v2.webp', w: 1024, h: 1024, illustrative: true },
  'rose-petals': { local: 'editorial/rose-petals.webp', w: 1200, h: 782, illustrative: false },
  'herbal-powders': { local: 'editorial/sidr-powder.webp', w: 1024, h: 1024, illustrative: false },
  'sidr-powder': { local: 'editorial/sidr-powder.webp', w: 1024, h: 1024, illustrative: false },
  'argan-nuts': { local: 'editorial/argan-oil-v2.webp', w: 1024, h: 1024, illustrative: false },
  'packaging-argan': { local: 'editorial/packaging-argan-v2.webp', w: 1024, h: 1024, illustrative: true },
  'sourcing-powders': { local: 'editorial/nila-powder.webp', w: 1024, h: 1024, illustrative: true },
  'cooperative': { local: 'editorial/cooperative.webp', w: 500, h: 359, illustrative: true },
  'prickly-pear': { local: 'editorial/prickly-pear-product.webp', w: 1024, h: 1024, illustrative: false },
  'prickly-pear-blog': { local: 'editorial/prickly-pear-blog.webp', w: 1024, h: 1024, illustrative: false },
  'prickly-pear-product': { local: 'editorial/prickly-pear-product.webp', w: 1024, h: 1024, illustrative: false },
  'ghassoul': { local: 'editorial/ghassoul.webp', w: 750, h: 562, illustrative: false },
  'black-soap': { local: 'editorial/black-soap-v2.webp', w: 1024, h: 1024, illustrative: false },
  'pay-attijariwafa': { local: 'brand/payment/attijariwafa-bank.png', w: 866, h: 118, illustrative: false },
  'pay-westernunion': { local: 'brand/payment/western-union.png', w: 2002, h: 1504, illustrative: false },
  'pay-moneygram': { local: 'brand/payment/moneygram.png', w: 3242, h: 773, illustrative: false },
  'pay-wise': { local: 'brand/payment/wise.png', w: 250, h: 250, illustrative: false },
  'pay-cards': { local: 'brand/payment/visa-mastercard.webp', w: 1024, h: 240, illustrative: false },
  'pay-stripe': { local: 'brand/payment/stripe.png', w: 259, h: 194, illustrative: false },
  'ship-fedex': { local: 'brand/shipping/fedex.png', w: 176, h: 50, illustrative: false },
  'ship-aramex': { local: 'brand/shipping/aramex.webp', w: 700, h: 200, illustrative: false },
  'ship-tnt': { local: 'brand/shipping/tnt.png', w: 960, h: 348, illustrative: false },
  'ship-ems': { local: 'brand/shipping/ems.png', w: 700, h: 394, illustrative: false },
  'ship-chronopost': { local: 'brand/shipping/chronopost.png', w: 339, h: 77, illustrative: false },
  'ship-dhl': { local: 'brand/shipping/dhl.png', w: 960, h: 297, illustrative: false },
  'brand-packaging-concept': { local: 'editorial/brand-packaging-concept-v2.webp', w: 1024, h: 1024, illustrative: true },
  'cyperus-rotundus-oil': { local: 'products/cyperus-rotundus-oil.webp', w: 1024, h: 1024, illustrative: false },
  'aker-fassi-clay-pot': { local: 'products/aker-fassi-clay-pot-v2.webp', w: 1024, h: 1024, illustrative: false },
  'moroccan-kessa-glove': { local: 'products/moroccan-kessa-glove.webp', w: 1024, h: 1024, illustrative: false },
  'blue-nila': { local: 'products/blue-nila.webp', w: 1024, h: 1024, illustrative: false },
  'blue-nila-stone': { local: 'products/blue-nila-stone.webp', w: 1024, h: 1024, illustrative: false },
  'moroccan-musk-bars': { local: 'products/moroccan-musk-bars.webp', w: 1024, h: 1024, illustrative: false },
  'moroccan-tabrima-powder': { local: 'products/moroccan-tabrima-powder.webp', w: 1024, h: 1024, illustrative: false },
} as const;
export type AssetKey = keyof typeof assets;
export type ResolvedImage = { src: string; width: number; height: number; illustrative: boolean };
export function img(key: AssetKey): ResolvedImage {
  const a = assets[key];
  return { src: `/images/${a.local}`, width: a.w, height: a.h, illustrative: a.illustrative };
}
export function absoluteImage(key: AssetKey, siteUrl: string): string { return `${siteUrl}${img(key).src}`; }
