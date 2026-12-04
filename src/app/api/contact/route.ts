import { NextRequest, NextResponse } from 'next/server';

interface ContactPayload {
  firstName?: unknown;
  lastName?: unknown;
  email?: unknown;
  phone?: unknown;
  service?: unknown;
  message?: unknown;
}

const NAME_PATTERN = /^[\p{L}\s'-]+$/u;
const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const PHONE_PATTERN = /^[+0-9\s\-().]{7,20}$/;
const ALLOWED_SERVICES = new Set([
  '',
  'matchmaking',
  'family',
  'membership',
  'overseas',
  'event',
  'other',
]);

// Simple in-memory rate limiter (5 requests per 60 seconds per client key)
// TODO(security): Replace with Redis/distributed rate limiter in multi-instance production.
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const timestamps = (rateBuckets.get(clientKey) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    rateBuckets.set(clientKey, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(clientKey, timestamps);
  return false;
}

function validateString(
  val: unknown,
  label: string,
  minLen: number,
  maxLen: number,
  pattern?: RegExp
): string | null {
  if (typeof val !== 'string') return `${label} is required.`;
  const trimmed = val.trim();
  if (trimmed.length < minLen) {
    return `${label} must be at least ${minLen} characters.`;
  }
  if (trimmed.length > maxLen) {
    return `${label} must be at most ${maxLen} characters.`;
  }
  if (pattern && !pattern.test(trimmed)) {
    return `${label} contains invalid characters.`;
  }
  return null;
}

export async function POST(request: NextRequest) {
  const clientIp =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'local-client';

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again in a minute.' },
      { status: 429, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  // Enforce same-origin check when Origin header is present
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (origin && host) {
    try {
      const originHost = new URL(origin).host;
      if (originHost !== host) {
        return NextResponse.json(
          { error: 'Invalid request origin.' },
          { status: 403, headers: { 'Cache-Control': 'no-store' } }
        );
      }
    } catch {
      return NextResponse.json(
        { error: 'Invalid request origin.' },
        { status: 403, headers: { 'Cache-Control': 'no-store' } }
      );
    }
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: 'Invalid request payload.' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const validationError =
    validateString(body.firstName, 'First name', 2, 50, NAME_PATTERN) ||
    validateString(body.lastName, 'Last name', 2, 50, NAME_PATTERN) ||
    validateString(body.email, 'Email address', 5, 100, EMAIL_PATTERN) ||
    validateString(body.phone, 'Phone number', 7, 20, PHONE_PATTERN) ||
    validateString(body.message, 'Message', 10, 1000);

  if (validationError) {
    return NextResponse.json(
      { error: validationError },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const service = typeof body.service === 'string' ? body.service.trim() : '';
  if (!ALLOWED_SERVICES.has(service)) {
    return NextResponse.json(
      { error: 'Invalid service selection.' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  // TODO(security): Persist validated inquiry to database using parameterized queries / ORM
  // and notify consultants without logging PII.

  return NextResponse.json(
    {
      ok: true,
      message:
        'Thank you! Your message has been received. Our consultant will contact you within 24 hours.',
    },
    { status: 200, headers: { 'Cache-Control': 'no-store' } }
  );
}
