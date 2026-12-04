import {
  createHmac,
  randomBytes,
  scryptSync,
  timingSafeEqual,
} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { cookies } from 'next/headers';

export const SESSION_COOKIE_NAME = 'aitemad_mgr_session';
export const CSRF_COOKIE_NAME = 'aitemad_csrf';
const SESSION_TTL_SECONDS = 60 * 60 * 8; // 8 hours

interface SessionPayload {
  sub: string;
  role: 'manager';
  exp: number;
}

const DATA_DIR = path.join(process.cwd(), 'data');
const SECRET_FILE = path.join(DATA_DIR, '.session_secret');

function getSessionSecret(): string {
  if (process.env.SESSION_SECRET && process.env.SESSION_SECRET.length >= 32) {
    return process.env.SESSION_SECRET;
  }
  if (fs.existsSync(SECRET_FILE)) {
    const fileVal = fs.readFileSync(SECRET_FILE, 'utf-8').trim();
    if (fileVal.length >= 32) return fileVal;
  }
  console.warn(
    'Generating ephemeral session secret. Configure SESSION_SECRET in production!'
  );
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const generated = randomBytes(32).toString('hex');
  fs.writeFileSync(SECRET_FILE, generated, { mode: 0o600 });
  return generated;
}

export function hashPassword(password: string, saltHex?: string): string {
  const salt = saltHex || randomBytes(16).toString('hex');
  const derived = scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;

  const expected = Buffer.from(keyHex, 'hex');
  const actual = scryptSync(password, salt, 64);
  if (expected.length !== actual.length) return false;
  return timingSafeEqual(expected, actual);
}

export function verifyManagerCredentials(
  username: string,
  password: string
): boolean {
  const expectedUser = process.env.MANAGER_USERNAME;
  const expectedHash = process.env.MANAGER_PASSWORD_HASH;
  if (!expectedUser || !expectedHash) {
    return false;
  }

  const userBuf = Buffer.from(username.trim());
  const expectedUserBuf = Buffer.from(expectedUser);
  if (userBuf.length !== expectedUserBuf.length) {
    return false;
  }
  const userMatches = timingSafeEqual(userBuf, expectedUserBuf);
  const passMatches = verifyPassword(password, expectedHash);
  return userMatches && passMatches;
}

export function createSessionToken(username: string): string {
  const payload: SessionPayload = {
    sub: username,
    role: 'manager',
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  };
  const data = Buffer.from(JSON.stringify(payload), 'utf-8').toString(
    'base64url'
  );
  const sig = createHmac('sha256', getSessionSecret())
    .update(data)
    .digest('base64url');
  return `${data}.${sig}`;
}

export function verifySessionToken(token: string): SessionPayload | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [data, sig] = parts;
  if (!data || !sig) return null;

  const expectedSig = createHmac('sha256', getSessionSecret())
    .update(data)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(data, 'base64url').toString('utf-8')
    ) as SessionPayload;
    if (
      parsed.role !== 'manager' ||
      typeof parsed.sub !== 'string' ||
      typeof parsed.exp !== 'number'
    ) {
      return null;
    }
    if (parsed.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function getAuthenticatedManager(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export function validateCsrfTokens(
  cookieToken: string | undefined,
  headerToken: string | null
): boolean {
  if (!cookieToken || !headerToken) return false;
  const a = Buffer.from(cookieToken);
  const b = Buffer.from(headerToken);
  if (a.length !== b.length || a.length < 16) return false;
  return timingSafeEqual(a, b);
}
