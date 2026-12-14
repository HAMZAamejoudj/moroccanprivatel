'use client';

import { useRef, useState, type FormEvent } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, Mail, MessageCircle } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { fmt } from '@/lib/format';
import { collectionKeys, projectTypes, quantityKeys, validateInquiry, type FieldErrors } from '@/lib/validation/inquiry';
import type { Dictionary } from '@/content/dictionaries/en';

type Props = {
  t: Dictionary['form'];
  collections: Record<(typeof collectionKeys)[number], string>;
  contact: { email: string; whatsappUrl: string; whatsappLabel: string; emailLabel: string };
  moq: number;
  locale: string;
  defaultCollection?: string;
  defaultMessage?: string;
  compact?: boolean;
};

type Status = 'idle' | 'sending' | 'success' | 'error' | 'not_configured' | 'rate_limited';

const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

export function InquiryForm({ t, collections, contact, moq, locale, defaultCollection, defaultMessage, compact }: Props) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const startedAt = useRef<number>(0);
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  const markStart = () => { if (!startedAt.current) startedAt.current = Date.now(); };

  function read(form: HTMLFormElement) {
    const fd = new FormData(form);
    return {
      name: String(fd.get('name') ?? ''),
      company: String(fd.get('company') ?? ''),
      email: String(fd.get('email') ?? ''),
      phone: String(fd.get('phone') ?? ''),
      country: String(fd.get('country') ?? ''),
      projectType: String(fd.get('projectType') ?? ''),
      collections: fd.getAll('collections').map(String),
      quantity: String(fd.get('quantity') ?? ''),
      packaging: String(fd.get('packaging') ?? ''),
      message: String(fd.get('message') ?? ''),
      consent: fd.get('consent') === 'on',
      hp: String(fd.get('website') ?? ''),
    };
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    const { hp, ...data } = read(form);

    const v = validateInquiry(data);
    if (!v.ok) {
      setErrors(v.errors);
      setStatus('idle');
      requestAnimationFrame(() => {
        summaryRef.current?.focus();
        const first = Object.keys(v.errors)[0];
        (form.querySelector(`[name="${first}"]`) as HTMLElement | null)?.focus();
      });
      return;
    }
    setErrors({});
    setStatus('sending');

    try {
      // 1) Server-side gate: validation, honeypot, timing, rate limit.
      const gate = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: v.data, hp, startedAt: startedAt.current || Date.now() }),
      });
      const g = (await gate.json().catch(() => ({}))) as { ok?: boolean; code?: string; errors?: FieldErrors };
      if (!g.ok) {
        if (g.code === 'invalid' && g.errors) { setErrors(g.errors); setStatus('idle'); return; }
        if (g.code === 'not_configured') { setStatus('not_configured'); return; }
        if (g.code === 'rate_limited') { setStatus('rate_limited'); return; }
        setStatus('error');
        return;
      }
      if (!ACCESS_KEY) { setStatus('not_configured'); return; }

      // 2) Delivery: success is shown only if Web3Forms confirms the email was accepted.
      const d = v.data;
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Private label inquiry: ${d.company || d.name} (${d.country})`,
          from_name: 'MoroccanPrivateLabel.com',
          replyto: d.email,
          botcheck: '',
          'Full name': d.name,
          Company: d.company || '-',
          Email: d.email,
          Phone: d.phone || '-',
          Country: d.country,
          'Project type': t.projectTypes[d.projectType],
          Collections: d.collections.map((c) => collections[c]).join(', '),
          'Estimated quantity': fmt(t.quantities[d.quantity], { moq }),
          Packaging: d.packaging || '-',
          Message: d.message,
          'Site language': locale,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (res.ok && json.success === true) {
        setStatus('success');
        formRef.current?.reset();
        startedAt.current = 0;
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="rounded-[var(--radius-lg)] border border-line bg-white p-8 sm:p-10">
        <CheckCircle2 className="h-9 w-9 text-success" strokeWidth={1.5} aria-hidden />
        <p className="mt-5 text-2xl font-semibold tracking-tight">{t.successTitle}</p>
        <p className="mt-3 text-muted">{t.successText}</p>
        <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-6">
          <MessageCircle className="h-4 w-4" aria-hidden /> {contact.whatsappLabel}
        </a>
      </div>
    );
  }

  const err = (k: keyof FieldErrors) => (errors[k] ? t.errors[errors[k] as keyof typeof t.errors] ?? t.errors.required : undefined);
  const hasErrors = Object.keys(errors).length > 0;
  const fieldProps = (k: keyof FieldErrors) => ({
    id: `f-${k}`,
    name: k,
    'aria-invalid': errors[k] ? (true as const) : undefined,
    'aria-describedby': errors[k] ? `f-${k}-err` : undefined,
  });
  const errEl = (k: keyof FieldErrors) => (errors[k] ? <p id={`f-${k}-err`} className="field-error">{err(k)}</p> : null);
  const label = (k: keyof typeof t.fields, opt?: boolean) => (
    <label htmlFor={`f-${k}`} className="field-label">
      {t.fields[k]} {opt && <span className="font-normal text-muted">({t.optional})</span>}
    </label>
  );

  const failure = status === 'error' || status === 'not_configured' || status === 'rate_limited';

  return (
    <form ref={formRef} onSubmit={onSubmit} onFocus={markStart} noValidate className="relative space-y-6" aria-busy={status === 'sending'}>
      <div ref={summaryRef} tabIndex={-1} aria-live="assertive" className="outline-none">
        {hasErrors && (
          <p className="flex items-center gap-2 rounded-xl border border-danger/30 bg-danger/5 px-4 py-3 text-sm font-medium text-danger">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden /> {t.errors.summary}
          </p>
        )}
        {failure && (
          <div role="alert" className="rounded-xl border border-danger/30 bg-danger/5 p-5 text-sm">
            <p className="flex items-center gap-2 font-semibold text-danger"><AlertCircle className="h-4 w-4" aria-hidden />
              {status === 'rate_limited' ? t.errors.rateLimited : t.errorTitle}</p>
            <p className="mt-1.5 text-ink/80">{status === 'not_configured' ? t.notConfigured : t.errorText}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={`mailto:${contact.email}`} className="btn btn-ghost !min-h-10 !py-2 text-sm"><Mail className="h-4 w-4" aria-hidden />{contact.email}</a>
              <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !min-h-10 !py-2 text-sm"><MessageCircle className="h-4 w-4" aria-hidden />{contact.whatsappLabel}</a>
            </div>
          </div>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>{label('name')}<input {...fieldProps('name')} autoComplete="name" required className="field" placeholder={t.placeholders.name} />{errEl('name')}</div>
        <div>{label('company', true)}<input {...fieldProps('company')} autoComplete="organization" className="field" placeholder={t.placeholders.company} />{errEl('company')}</div>
        <div>{label('email')}<input {...fieldProps('email')} type="email" autoComplete="email" required dir="ltr" className="field rtl:text-right" placeholder={t.placeholders.email} />{errEl('email')}</div>
        <div>{label('phone', true)}<input {...fieldProps('phone')} type="tel" autoComplete="tel" dir="ltr" className="field rtl:text-right" placeholder={t.placeholders.phone} />{errEl('phone')}</div>
        <div>{label('country')}<input {...fieldProps('country')} autoComplete="country-name" required className="field" placeholder={t.placeholders.country} />{errEl('country')}</div>
        <div>
          {label('projectType')}
          <select {...fieldProps('projectType')} required defaultValue="" className="field appearance-none bg-[length:1rem] bg-[position:right_1rem_center] bg-no-repeat rtl:bg-[position:left_1rem_center]"
            style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%235c645d' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")" }}>
            <option value="" disabled>{t.select}</option>
            {projectTypes.map((p) => <option key={p} value={p}>{t.projectTypes[p]}</option>)}
          </select>
          {errEl('projectType')}
        </div>
      </div>

      <fieldset aria-describedby={errors.collections ? 'f-collections-err' : undefined}>
        <legend className="field-label">{t.fields.collections}</legend>
        <div className="mt-1 flex flex-wrap gap-2">
          {collectionKeys.map((c) => (
            <label key={c} className="group relative cursor-pointer">
              <input type="checkbox" name="collections" value={c} defaultChecked={defaultCollection === c} className="peer sr-only" />
              <span className="inline-flex min-h-10 items-center rounded-full border border-line bg-white px-4 text-sm font-medium transition-colors group-hover:border-ink/40 peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand">
                {collections[c]}
              </span>
            </label>
          ))}
        </div>
        {errEl('collections')}
      </fieldset>

      <div className={`grid gap-5 ${compact ? '' : 'sm:grid-cols-2'}`}>
        <fieldset aria-describedby={errors.quantity ? 'f-quantity-err' : undefined}>
          <legend className="field-label">{t.fields.quantity}</legend>
          <div className="mt-1 grid gap-2">
            {quantityKeys.map((q) => (
              <label key={q} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-[var(--radius-sm)] border border-line bg-white px-4 text-[0.9375rem] has-[:checked]:border-brand has-[:checked]:bg-brand-soft">
                <input type="radio" name="quantity" value={q} className="h-4 w-4 accent-[var(--color-brand)]" />
                {fmt(t.quantities[q], { moq })}
              </label>
            ))}
          </div>
          {errEl('quantity')}
        </fieldset>
        <div>
          {label('packaging', true)}
          <textarea {...fieldProps('packaging')} rows={compact ? 3 : 8} className="field resize-y" placeholder={t.placeholders.packaging} />
          {errEl('packaging')}
        </div>
      </div>

      <div>{label('message')}<textarea {...fieldProps('message')} defaultValue={defaultMessage} rows={5} required className="field resize-y" placeholder={t.placeholders.message} />{errEl('message')}</div>

      {/* Honeypot: hidden from people and assistive tech */}
      <div aria-hidden="true" className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0 [clip-path:inset(50%)]">
        <label htmlFor="f-website">Website</label>
        <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm text-ink/85">
          <input type="checkbox" name="consent" aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? 'f-consent-err' : undefined} className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--color-brand)]" />
          <span>{t.consent} <Link href="/privacy-policy" className="font-semibold text-brand underline underline-offset-2">{t.consentLink}</Link>.</span>
        </label>
        {errEl('consent')}
      </div>

      <button type="submit" disabled={status === 'sending'} className="btn btn-primary w-full sm:w-auto disabled:opacity-70">
        {status === 'sending' ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden />{t.sending}</> : <>{t.submit}<ArrowRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden /></>}
      </button>
    </form>
  );
}
