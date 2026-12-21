import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { cache } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

/**
 * Admin sessions: a small signed cookie (HMAC-SHA256), checked on the server for every admin page
 * and action. No database: the cookie only says who is logged in and until when.
 *
 * SESSION_SECRET signs the cookie. Set it in production (any long random string, e.g.
 * `openssl rand -base64 32`). Without it a random secret is made when the server starts, which is
 * safe but logs everyone out on every restart or redeploy, and does not work if the host runs the
 * app as several processes.
 *
 * The fallback lives on globalThis: a production build can load this file more than once (the login
 * action and the pages end up in different bundles), and each copy must sign with the same secret,
 * or a fresh login is rejected on the very next page.
 */

const COOKIE = 'ecopack_admin';
const MAX_AGE_S = 8 * 60 * 60; // one working day
export const ADMIN_LOGIN_PATH = '/admin/login';

const shared = globalThis as typeof globalThis & { __ecopackSessionSecret?: string; __ecopackSessionWarned?: boolean };
const SECRET = process.env.SESSION_SECRET?.trim() || (shared.__ecopackSessionSecret ??= randomBytes(32).toString('base64'));
if (!process.env.SESSION_SECRET?.trim() && process.env.NODE_ENV === 'production' && !shared.__ecopackSessionWarned) {
  shared.__ecopackSessionWarned = true;
  console.warn('SESSION_SECRET is not set: staff portal sessions end on every restart. Set it in the hosting panel.');
}

type Payload = { u: string; exp: number };
export type AdminSession = { username: string; expiresAt: Date };

const b64 = (s: string) => Buffer.from(s, 'utf8').toString('base64url');
const sign = (data: string) => createHmac('sha256', SECRET).update(data).digest('base64url');

function encode(p: Payload): string {
  const body = b64(JSON.stringify(p));
  return `${body}.${sign(body)}`;
}

function decode(token: string | undefined): Payload | null {
  if (!token) return null;
  const [body, sig] = token.split('.');
  if (!body || !sig) return null;
  const expected = Buffer.from(sign(body));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  try {
    const p = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as Payload;
    if (typeof p.u !== 'string' || typeof p.exp !== 'number' || p.exp * 1000 < Date.now()) return null;
    return p;
  } catch {
    return null;
  }
}

export async function createSession(username: string): Promise<void> {
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE_S;
  (await cookies()).set(COOKIE, encode({ u: username, exp }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/admin',
    maxAge: MAX_AGE_S,
  });
}

export async function deleteSession(): Promise<void> {
  (await cookies()).set(COOKIE, '', { path: '/admin', maxAge: 0 });
}

/** The current session, or null. Never redirects. */
export const readSession = cache(async (): Promise<AdminSession | null> => {
  const p = decode((await cookies()).get(COOKIE)?.value);
  return p ? { username: p.u, expiresAt: new Date(p.exp * 1000) } : null;
});

/** Use at the top of every protected admin page and action: sends visitors without a session to the login page. */
export async function verifySession(): Promise<AdminSession> {
  const s = await readSession();
  if (!s) redirect(ADMIN_LOGIN_PATH);
  return s;
}
