'use client';

import { useActionState, useState } from 'react';
import { login, type LoginState } from '@/app/admin/actions';
import { Icon } from '@/components/Icon';

const field =
  'peer w-full rounded-xl border border-line bg-white py-3 pe-4 ps-11 text-ink outline-none transition duration-200 placeholder:text-muted/70 hover:border-brand-300 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15';
const fieldIcon = 'pointer-events-none absolute start-3.5 top-1/2 size-5 -translate-y-1/2 text-muted transition peer-focus:text-brand-600';

export function LoginForm({ next }: { next?: string }) {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  const [show, setShow] = useState(false);
  const [caps, setCaps] = useState(false);
  const checkCaps = (e: React.KeyboardEvent) => setCaps(e.getModifierState('CapsLock'));

  return (
    // key: a failed attempt re-mounts the fields, replaying the shake.
    <form action={action} className="space-y-5" noValidate>
      <input type="hidden" name="next" value={next ?? ''} />
      <div key={state.attempt ?? 0} className={state.error ? 'ad-shake space-y-5' : 'space-y-5'}>
        <div>
          <label htmlFor="username" className="mb-1.5 block text-sm font-semibold text-ink">
            Username
          </label>
          <div className="relative">
            <input id="username" name="username" autoComplete="username" required autoFocus defaultValue={state.username} className={field} placeholder="admin" aria-invalid={state.error ? true : undefined} />
            <Icon name="user" className={fieldIcon} />
          </div>
        </div>
        <div>
          <label htmlFor="password" className="mb-1.5 block text-sm font-semibold text-ink">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={show ? 'text' : 'password'}
              autoComplete="current-password"
              required
              className={`${field} pe-20`}
              placeholder="••••••••"
              onKeyDown={checkCaps}
              onKeyUp={checkCaps}
              onBlur={() => setCaps(false)}
              aria-invalid={state.error ? true : undefined}
              aria-describedby={caps ? 'caps-note' : undefined}
            />
            <Icon name="lock" className={fieldIcon} />
            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              className="absolute inset-y-1.5 end-1.5 rounded-lg px-3 text-xs font-semibold text-brand-700 transition hover:bg-brand-50"
              aria-pressed={show}
              aria-label={show ? 'Hide password' : 'Show password'}
            >
              {show ? 'Hide' : 'Show'}
            </button>
          </div>
          {caps ? (
            <p id="caps-note" className="ad-swap mt-2 flex items-center gap-1.5 text-sm font-medium text-amber-700">
              <Icon name="shield" className="size-4" /> Caps Lock is on
            </p>
          ) : null}
        </div>

        {state.error ? (
          <p role="alert" className="ad-swap flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 ring-1 ring-red-200">
            <Icon name="close" className="size-4 shrink-0" />
            {state.error}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-brand-500 px-6 py-3.5 font-semibold text-white shadow-lg shadow-brand-900/15 transition duration-300 hover:scale-[1.02] hover:bg-brand-600 hover:shadow-xl active:scale-[0.98] disabled:cursor-wait disabled:opacity-80"
      >
        <span aria-hidden="true" className="csr-sheen pointer-events-none absolute inset-y-0 -start-1/4 w-1/5 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
        {pending ? (
          <span aria-hidden="true" className="size-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
        ) : (
          <Icon name="lock" className="size-5 transition group-hover:-rotate-12" />
        )}
        {pending ? 'Signing in…' : 'Sign in'}
        {pending ? null : <Icon name="arrow-right" className="size-5 transition group-hover:translate-x-1" />}
      </button>
    </form>
  );
}
