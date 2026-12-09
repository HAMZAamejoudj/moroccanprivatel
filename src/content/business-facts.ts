/**
 * Single source of truth for verifiable business facts.
 * Every claim shown on the site that concerns the company itself must come from here.
 * `status` documents how each fact was verified (see docs/owner-verification.md).
 */

export const business = {
  name: 'Moroccan Private Label',
  legalName: 'Moroccan Private Label', // TODO(owner): registered company name, legal form, ICE/RC numbers
  domain: 'https://moroccanprivatelabel.com',
  email: 'inquiry@moroccanprivatelabel.com', // confirmed by owner 2026-12-08
  phoneDisplay: '+212 648-273228',
  phoneE164: '+212648273228',
  whatsappUrl: 'https://wa.me/212648273228',
  address: {
    // confirmed by owner 2026-12-08 (Plus Code JW8W+XC8)
    street: 'Rue El Bayrouni',
    plusCode: 'JW8W+XC8',
    city: 'Marrakech',
    postalCode: '40150',
    countryCode: 'MA',
    country: 'Morocco',
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=JW8W%2BXC8%20Marrakech',
  social: {
    facebook: 'https://www.facebook.com/moroccanorganica/',
    instagram: 'https://www.instagram.com/moroccanorganic/',
    tiktok: 'https://www.tiktok.com/@moroccanbeauty_shop',
  },
  /** Commercial claims confirmed by the owner on 2026-12-08. */
  claims: {
    moqPieces: 50, // per product reference
    organicCertifications: ['ECOCERT', 'USDA Organic'] as const, // certified-organic ingredients
    coaPerBatch: true,
    sdsPerBatch: true,
    customFormulationLab: true,
    worldwideShipping: true,
  },
  paymentMethods: [
    { name: 'Attijariwafa Bank', asset: 'pay-attijariwafa' },
    { name: 'Visa / Mastercard', asset: 'pay-cards' },
    { name: 'Stripe', asset: 'pay-stripe' },
    { name: 'Wise', asset: 'pay-wise' },
    { name: 'Western Union', asset: 'pay-westernunion' },
    { name: 'MoneyGram', asset: 'pay-moneygram' },
  ],
  shippingPartners: [
    { name: 'DHL', asset: 'ship-dhl' },
    { name: 'FedEx', asset: 'ship-fedex' },
    { name: 'Aramex', asset: 'ship-aramex' },
    { name: 'TNT', asset: 'ship-tnt' },
    { name: 'EMS', asset: 'ship-ems' },
    { name: 'Chronopost', asset: 'ship-chronopost' },
  ],
  /** Sister websites operated by the same owner (legitimate external links). */
  sisterSites: [{ name: 'Moroccan Organica', url: 'https://www.moroccanorganica.com/' }],
} as const;

export type Business = typeof business;
