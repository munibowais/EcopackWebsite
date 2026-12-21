'use server';

import { redirect } from 'next/navigation';
import { checkCredentials } from '@/lib/admin/credentials';
import { ADMIN_LOGIN_PATH, createSession, deleteSession } from '@/lib/admin/session';

/** `attempt` changes on every failed try, so the form can replay its error animation. */
export type LoginState = { error?: string; username?: string; attempt?: number };

/** Only allow returning to a page inside the admin area (never an outside address). */
function safeNext(next: FormDataEntryValue | null): string {
  const n = typeof next === 'string' ? next : '';
  return n.startsWith('/admin') && !n.startsWith('//') && !n.startsWith(ADMIN_LOGIN_PATH) ? n : '/admin';
}

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const username = String(formData.get('username') ?? '').slice(0, 100);
  const password = String(formData.get('password') ?? '').slice(0, 200);

  if (!username || !password) return { error: 'Enter your username and password.', username, attempt: Date.now() };

  if (!checkCredentials(username, password)) {
    // A short pause makes password guessing slower.
    await new Promise((r) => setTimeout(r, 700));
    return { error: 'Incorrect username or password.', username, attempt: Date.now() };
  }

  await createSession(username.trim().toLowerCase());
  redirect(safeNext(formData.get('next')));
}

export async function logout(): Promise<void> {
  await deleteSession();
  redirect(ADMIN_LOGIN_PATH);
}
