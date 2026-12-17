import { createHash, timingSafeEqual } from 'node:crypto';

/**
 * Demo admin account. Override with ADMIN_USERNAME / ADMIN_PASSWORD in the hosting panel;
 * the defaults (admin / admin123) are for the demo only and must be changed before real data or
 * uploads are enabled.
 */
export const DEMO_USERNAME = 'admin';
export const DEMO_PASSWORD = 'admin123';

const username = () => process.env.ADMIN_USERNAME?.trim() || DEMO_USERNAME;
const password = () => process.env.ADMIN_PASSWORD || DEMO_PASSWORD;

/** True when the hosting panel has not replaced the demo credentials. */
export const usingDemoCredentials = () => !process.env.ADMIN_USERNAME && !process.env.ADMIN_PASSWORD;

// Compare fixed-length hashes so the check takes the same time whatever was typed.
const digest = (s: string) => createHash('sha256').update(s, 'utf8').digest();
const same = (a: string, b: string) => timingSafeEqual(digest(a), digest(b));

export function checkCredentials(user: string, pass: string): boolean {
  // Evaluate both so a wrong username and a wrong password take the same time.
  const u = same(user.trim().toLowerCase(), username().toLowerCase());
  const p = same(pass, password());
  return u && p;
}
