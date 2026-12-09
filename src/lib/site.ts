export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://moroccanprivatelabel.com').replace(/\/$/, '');
export const IS_PRODUCTION = process.env.NEXT_PUBLIC_SITE_ENV === 'production';
