import type { Dictionary } from '@/content/dictionaries/en';
import type { Locale } from '@/i18n/routing';
import { business } from '@/content/business-facts';
import { InquiryForm } from './InquiryForm';

export function InquiryBlock({ t, locale, compact, defaultCollection }: { t: Dictionary; locale: Locale; compact?: boolean; defaultCollection?: string }) {
  const collections = Object.fromEntries(t.home.collections.items.map((c) => [c.key, c.title])) as Record<'face' | 'body' | 'hair' | 'oils' | 'hammam' | 'powders', string>;
  return (
    <InquiryForm
      t={t.form}
      collections={collections}
      locale={locale}
      moq={business.claims.moqPieces}
      compact={compact}
      defaultCollection={defaultCollection}
      contact={{ email: business.email, whatsappUrl: business.whatsappUrl, whatsappLabel: t.common.cta.whatsapp, emailLabel: t.common.cta.email }}
    />
  );
}
