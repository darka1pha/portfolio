import crypto from 'crypto';
import { cookies, headers } from 'next/headers';

const SESSION_COOKIE_NAME = 'portfolio_admin_session';
const SESSION_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours

const LOGIN_WINDOW_MS = 15 * 60 * 1000;
const MAX_LOGIN_ATTEMPTS = 5;
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

function getSigningSecret(): string | null {
  const password = process.env.ADMIN_PASSWORD;
  if (!password || password.trim().length === 0) return null;
  return process.env.ADMIN_SESSION_SECRET || `admin-session:${password}`;
}

function sha256Buffer(input: string): Buffer {
  return crypto.createHash('sha256').update(input, 'utf8').digest();
}

function signPayload(payload: string, secret: string): string {
  return crypto
    .createHmac('sha256', secret)
    .update(payload, 'utf8')
    .digest('hex');
}

export function isAdminConfigured(): boolean {
  return Boolean(
    process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.trim().length > 0
  );
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const secret = getSigningSecret();
  if (!secret) return false;

  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return false;

  const parts = token.split('.');
  if (parts.length !== 2) return false;

  const [expiresAtStr, signature] = parts;
  const expiresAt = Number(expiresAtStr);
  if (!Number.isFinite(expiresAt) || Date.now() > expiresAt) {
    return false;
  }

  const expectedSig = signPayload(expiresAtStr, secret);
  const sigBuf = sha256Buffer(signature);
  const expectedBuf = sha256Buffer(expectedSig);

  return crypto.timingSafeEqual(sigBuf, expectedBuf);
}

export async function verifyAndCreateAdminSession(
  candidatePassword: string
): Promise<{ ok: boolean; error?: string }> {
  const expectedPassword = process.env.ADMIN_PASSWORD;
  const secret = getSigningSecret();

  if (!expectedPassword || !secret) {
    return {
      ok: false,
      error: 'ADMIN_PASSWORD is not configured in environment variables.',
    };
  }

  const reqHeaders = await headers();
  const clientIp =
    reqHeaders.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    reqHeaders.get('x-real-ip') ||
    'unknown-ip';

  const now = Date.now();
  const attempt = loginAttempts.get(clientIp);
  if (attempt && now < attempt.resetAt && attempt.count >= MAX_LOGIN_ATTEMPTS) {
    return {
      ok: false,
      error: 'Too many failed attempts. Please wait 15 minutes and try again.',
    };
  }

  const candidateHash = sha256Buffer(candidatePassword);
  const expectedHash = sha256Buffer(expectedPassword);
  const matches = crypto.timingSafeEqual(candidateHash, expectedHash);

  if (!matches) {
    if (!attempt || now >= attempt.resetAt) {
      loginAttempts.set(clientIp, {
        count: 1,
        resetAt: now + LOGIN_WINDOW_MS,
      });
    } else {
      attempt.count += 1;
    }
    return { ok: false, error: 'Invalid admin password.' };
  }

  loginAttempts.delete(clientIp);

  const expiresAt = String(now + SESSION_TTL_MS);
  const signature = signPayload(expiresAt, secret);
  const token = `${expiresAt}.${signature}`;

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    expires: new Date(Number(expiresAt)),
  });

  return { ok: true };
}

export async function clearAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}
