import { NextRequest, NextResponse } from 'next/server';
import {
  CSRF_COOKIE_NAME,
  SESSION_COOKIE_NAME,
  validateCsrfTokens,
} from '@/lib/auth';

export async function POST(request: NextRequest) {
  const csrfCookie = request.cookies.get(CSRF_COOKIE_NAME)?.value;
  const csrfHeader = request.headers.get('x-csrf-token');
  if (!validateCsrfTokens(csrfCookie, csrfHeader)) {
    return NextResponse.json(
      { error: 'Invalid security token.' },
      { status: 403, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const isHttps = request.nextUrl.protocol === 'https:';
  const response = NextResponse.json(
    { ok: true },
    { status: 200, headers: { 'Cache-Control': 'no-store' } }
  );

  response.cookies.set(SESSION_COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    secure: isHttps,
    path: '/',
    maxAge: 0,
  });

  return response;
}
