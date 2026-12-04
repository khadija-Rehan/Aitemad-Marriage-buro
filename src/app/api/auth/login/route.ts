import { NextRequest, NextResponse } from 'next/server';
import {
  CSRF_COOKIE_NAME,
  SESSION_COOKIE_NAME,
  createSessionToken,
  validateCsrfTokens,
  verifyManagerCredentials,
} from '@/lib/auth';

interface LoginPayload {
  username?: unknown;
  password?: unknown;
}

// Rate limit login attempts: 8 attempts per 5 minutes per IP
// TODO(security): Use Redis/distributed rate limiter in multi-instance production.
const LOGIN_WINDOW_MS = 300_000;
const LOGIN_MAX_ATTEMPTS = 8;
const loginBuckets = new Map<string, number[]>();

function isLoginRateLimited(clientKey: string): boolean {
  const now = Date.now();
  const attempts = (loginBuckets.get(clientKey) ?? []).filter(
    (t) => now - t < LOGIN_WINDOW_MS
  );
  if (attempts.length >= LOGIN_MAX_ATTEMPTS) {
    loginBuckets.set(clientKey, attempts);
    return true;
  }
  attempts.push(now);
  loginBuckets.set(clientKey, attempts);
  return false;
}

export async function POST(request: NextRequest) {
  const clientIp =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'local-client';

  if (isLoginRateLimited(clientIp)) {
    return NextResponse.json(
      { error: 'Too many login attempts. Please wait a few minutes.' },
      { status: 429, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const csrfCookie = request.cookies.get(CSRF_COOKIE_NAME)?.value;
  const csrfHeader = request.headers.get('x-csrf-token');
  if (!validateCsrfTokens(csrfCookie, csrfHeader)) {
    return NextResponse.json(
      { error: 'Security token expired. Please refresh and try again.' },
      { status: 403, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  let body: LoginPayload;
  try {
    body = (await request.json()) as LoginPayload;
  } catch {
    return NextResponse.json(
      { error: 'Invalid login request.' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const username =
    typeof body.username === 'string' ? body.username.trim() : '';
  const password = typeof body.password === 'string' ? body.password : '';

  if (!username || !password || username.length > 60 || password.length > 128) {
    return NextResponse.json(
      { error: 'Invalid username or password.' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  // TODO(security): Consider adding MFA / TOTP verification for manager accounts in production.
  const valid = verifyManagerCredentials(username, password);
  if (!valid) {
    return NextResponse.json(
      { error: 'Invalid username or password.' },
      { status: 401, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const token = createSessionToken(username);
  const isHttps = request.nextUrl.protocol === 'https:';

  const response = NextResponse.json(
    { ok: true, username },
    {
      status: 200,
      headers: {
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    }
  );

  response.cookies.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isHttps,
    path: '/',
    maxAge: 60 * 60 * 8,
  });

  return response;
}
