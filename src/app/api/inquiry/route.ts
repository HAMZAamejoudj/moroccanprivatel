import { NextResponse, type NextRequest } from 'next/server';
import { validateInquiry } from '@/lib/validation/inquiry';

/**
 * Server-side gate for the inquiry form: schema validation, honeypot, minimum fill time,
 * and per-IP rate limiting. Delivery itself goes to Web3Forms from the browser (their free
 * plan only accepts client-side submissions); the UI shows success only after Web3Forms confirms.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > MAX_PER_WINDOW;
}

export async function POST(req: NextRequest) {
  let body: { data?: unknown; hp?: string; startedAt?: number };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, code: 'bad_request' }, { status: 400 });
  }
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || req.headers.get('x-real-ip') || 'unknown';
  if (rateLimited(ip)) return NextResponse.json({ ok: false, code: 'rate_limited' }, { status: 429 });

  // Honeypot filled or submitted implausibly fast: reject without detail.
  const started = Number(body.startedAt ?? 0);
  const elapsed = Date.now() - started;
  if (body.hp || !started || !Number.isFinite(elapsed) || elapsed < 3000 || elapsed > 24 * 3600 * 1000) {
    return NextResponse.json({ ok: false, code: 'rejected' }, { status: 422 });
  }

  const result = validateInquiry(body.data);
  if (!result.ok) return NextResponse.json({ ok: false, code: 'invalid', errors: result.errors }, { status: 422 });

  if (!process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY) {
    return NextResponse.json({ ok: false, code: 'not_configured' }, { status: 503 });
  }
  return NextResponse.json({ ok: true });
}
