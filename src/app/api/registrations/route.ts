import { randomUUID } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import {
  CSRF_COOKIE_NAME,
  getAuthenticatedManager,
  validateCsrfTokens,
} from '@/lib/auth';
import {
  appendRegistration,
  maskPhone,
  readRegistrations,
  updateRegistrationStatus,
  type ApplicationStatus,
  type StoredRegistration,
} from '@/lib/registrationsStore';

interface RegistrationPayload {
  lookingFor?: unknown;
  fullName?: unknown;
  age?: unknown;
  height?: unknown;
  maritalStatus?: unknown;
  education?: unknown;
  occupation?: unknown;
  city?: unknown;
  sectCaste?: unknown;
  familyDetails?: unknown;
  guardianRelation?: unknown;
  phone?: unknown;
  aboutSelf?: unknown;
  prefAgeRange?: unknown;
  prefHeight?: unknown;
  prefMaritalStatus?: unknown;
  prefEducation?: unknown;
  prefProfession?: unknown;
  prefCity?: unknown;
  prefCasteSect?: unknown;
  prefNotes?: unknown;
}

const PHONE_PATTERN = /^[+0-9\s\-().]{7,20}$/;
// Strip ASCII control characters while allowing English/Urdu text, digits, and punctuation
const CONTROL_CHARS = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g;

const ALLOWED_LOOKING_FOR = new Set(['bride', 'groom']);
const ALLOWED_MARITAL = new Set(['never_married', 'divorced', 'widowed']);
const ALLOWED_GUARDIAN = new Set([
  'self',
  'mother',
  'father',
  'brother',
  'sister',
  'other',
]);
const ALLOWED_PREF_MARITAL = new Set([
  'never_married',
  'any',
  'divorced_widowed',
]);
const ALLOWED_STATUSES = new Set<ApplicationStatus>([
  'new',
  'reviewed',
  'matched',
  'archived',
]);

// Sliding-window rate limiter (10 registrations per 60s per client)
// TODO(security): Use Redis/distributed rate limiting in multi-instance production.
const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 10;
const buckets = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const list = (buckets.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (list.length >= RATE_MAX) {
    buckets.set(key, list);
    return true;
  }
  list.push(now);
  buckets.set(key, list);
  return false;
}

function sanitizeText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.replace(CONTROL_CHARS, '').trim().slice(0, maxLen);
}

function checkSameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (!origin || !host) return true;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/**
 * GET /api/registrations — Manager-only endpoint.
 * Returns total application summary and stored registrations (phone masked by default).
 */
export async function GET() {
  const manager = await getAuthenticatedManager();
  if (!manager) {
    return NextResponse.json(
      { error: 'Unauthorized. Manager sign-in required.' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const all = await readRegistrations();
  const summary = {
    total: all.length,
    newCount: all.filter((r) => r.status === 'new').length,
    reviewedCount: all.filter((r) => r.status === 'reviewed').length,
    matchedCount: all.filter((r) => r.status === 'matched').length,
    archivedCount: all.filter((r) => r.status === 'archived').length,
  };

  const applications = all.map((item) => {
    const digits = item.phone.replace(/\D/g, '');
    const waDigits = digits.startsWith('0')
      ? `92${digits.slice(1)}`
      : digits;
    return {
      refCode: item.refCode,
      status: item.status,
      lookingFor: item.lookingFor,
      fullName: item.fullName,
      age: item.age,
      height: item.height,
      maritalStatus: item.maritalStatus,
      education: item.education,
      occupation: item.occupation,
      city: item.city,
      sectCaste: item.sectCaste,
      familyDetails: item.familyDetails,
      guardianRelation: item.guardianRelation,
      maskedPhone: maskPhone(item.phone),
      telUri: digits ? `tel:${item.phone}` : '',
      waUri: waDigits ? `https://wa.me/${waDigits}` : '',
      aboutSelf: item.aboutSelf,
      prefAgeRange: item.prefAgeRange,
      prefHeight: item.prefHeight,
      prefMaritalStatus: item.prefMaritalStatus,
      prefEducation: item.prefEducation,
      prefProfession: item.prefProfession,
      prefCity: item.prefCity,
      prefCasteSect: item.prefCasteSect,
      prefNotes: item.prefNotes,
      submittedAt: item.submittedAt,
    };
  });

  return NextResponse.json(
    { summary, applications },
    {
      status: 200,
      headers: {
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    }
  );
}

/**
 * POST /api/registrations — Public candidate registration endpoint.
 * Saves candidate bio + match preferences for manager review; returns only refCode.
 */
export async function POST(request: NextRequest) {
  const clientIp =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'local-client';

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      { error: 'Too many submissions. Please wait a minute and try again.' },
      { status: 429, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  if (!checkSameOrigin(request)) {
    return NextResponse.json(
      { error: 'Invalid request origin.' },
      { status: 403, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  let body: RegistrationPayload;
  try {
    body = (await request.json()) as RegistrationPayload;
  } catch {
    return NextResponse.json(
      { error: 'Invalid request payload.' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  if (
    typeof body.lookingFor !== 'string' ||
    !ALLOWED_LOOKING_FOR.has(body.lookingFor)
  ) {
    return NextResponse.json(
      { error: 'Please select whether you are registering for a Bride or Groom.' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  if (
    typeof body.maritalStatus !== 'string' ||
    !ALLOWED_MARITAL.has(body.maritalStatus)
  ) {
    return NextResponse.json(
      { error: 'Please select a valid marital status.' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  if (
    typeof body.guardianRelation !== 'string' ||
    !ALLOWED_GUARDIAN.has(body.guardianRelation)
  ) {
    return NextResponse.json(
      { error: 'Please select a valid guardian relation.' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  if (
    typeof body.prefMaritalStatus !== 'string' ||
    !ALLOWED_PREF_MARITAL.has(body.prefMaritalStatus)
  ) {
    return NextResponse.json(
      { error: 'Please select a preferred marital status.' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const numericAge = Number(body.age);
  if (!Number.isInteger(numericAge) || numericAge < 18 || numericAge > 120) {
    return NextResponse.json(
      { error: 'Please enter a valid adult age (18+ years, no upper limit).' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const fullName = sanitizeText(body.fullName, 80);
  if (!fullName) {
    return NextResponse.json(
      { error: 'Please enter the candidate name.' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const phone = sanitizeText(body.phone, 20);
  if (!phone || !PHONE_PATTERN.test(phone)) {
    return NextResponse.json(
      { error: 'Please enter a valid contact / WhatsApp number.' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const refCode = `ATD-${randomUUID().slice(0, 6).toUpperCase()}`;
  const submittedAt = new Date().toLocaleDateString('en-PK', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const record: StoredRegistration = {
    refCode,
    status: 'new',
    lookingFor: body.lookingFor as 'bride' | 'groom',
    fullName,
    age: numericAge,
    height: sanitizeText(body.height, 30),
    maritalStatus: body.maritalStatus,
    education: sanitizeText(body.education, 100),
    occupation: sanitizeText(body.occupation, 100),
    city: sanitizeText(body.city, 80),
    sectCaste: sanitizeText(body.sectCaste, 80),
    familyDetails: sanitizeText(body.familyDetails, 500),
    guardianRelation: body.guardianRelation,
    phone,
    aboutSelf: sanitizeText(body.aboutSelf, 600),
    prefAgeRange: sanitizeText(body.prefAgeRange, 40),
    prefHeight: sanitizeText(body.prefHeight, 30),
    prefMaritalStatus: body.prefMaritalStatus,
    prefEducation: sanitizeText(body.prefEducation, 100),
    prefProfession: sanitizeText(body.prefProfession, 100),
    prefCity: sanitizeText(body.prefCity, 100),
    prefCasteSect: sanitizeText(body.prefCasteSect, 80),
    prefNotes: sanitizeText(body.prefNotes, 600),
    submittedAt,
    createdAtIso: new Date().toISOString(),
  };

  // Persist in MongoDB (when MONGODB_URI is set) or local data/registrations.json
  await appendRegistration(record);

  return NextResponse.json(
    {
      ok: true,
      refCode,
      maskedPhone: maskPhone(phone),
      message: `Aap ki registration submit ho gayi hai (Ref: ${refCode}). Mr. Rehan jald aap ke family number par rabta karein ge.`,
    },
    { status: 201, headers: { 'Cache-Control': 'no-store' } }
  );
}

/**
 * PATCH /api/registrations — Manager-only status update with CSRF verification.
 */
export async function PATCH(request: NextRequest) {
  const manager = await getAuthenticatedManager();
  if (!manager) {
    return NextResponse.json(
      { error: 'Unauthorized. Manager sign-in required.' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const csrfCookie = request.cookies.get(CSRF_COOKIE_NAME)?.value;
  const csrfHeader = request.headers.get('x-csrf-token');
  if (!validateCsrfTokens(csrfCookie, csrfHeader)) {
    return NextResponse.json(
      { error: 'Invalid security token.' },
      { status: 403, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  let body: { refCode?: unknown; status?: unknown };
  try {
    body = (await request.json()) as { refCode?: unknown; status?: unknown };
  } catch {
    return NextResponse.json(
      { error: 'Invalid update payload.' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const refCode =
    typeof body.refCode === 'string' ? body.refCode.trim() : '';
  const status =
    typeof body.status === 'string'
      ? (body.status.trim() as ApplicationStatus)
      : null;

  if (
    !/^ATD-[A-Z0-9]{6}$/.test(refCode) ||
    !status ||
    !ALLOWED_STATUSES.has(status)
  ) {
    return NextResponse.json(
      { error: 'Invalid reference code or status.' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const updated = await updateRegistrationStatus(refCode, status);
  if (!updated) {
    return NextResponse.json(
      { error: 'Application not found.' },
      { status: 404, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  return NextResponse.json(
    { ok: true, refCode: updated.refCode, status: updated.status },
    { status: 200, headers: { 'Cache-Control': 'no-store' } }
  );
}
