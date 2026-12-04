import { randomBytes } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { CSRF_COOKIE_NAME } from '@/lib/auth';

export async function GET(request: NextRequest) {
  const token = randomBytes(24).toString('hex');
  const isHttps = request.nextUrl.protocol === 'https:';

  const response = NextResponse.json(
    { csrfToken: token },
    {
      status: 200,
      headers: {
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    }
  );

  response.cookies.set(CSRF_COOKIE_NAME, token, {
    httpOnly: false, // Double-submit token read by client to echo in X-CSRF-Token header
    sameSite: 'lax',
    secure: isHttps,
    path: '/',
    maxAge: 60 * 60 * 2,
  });

  return response;
}
