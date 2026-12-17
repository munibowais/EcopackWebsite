'use client';

import { useActionState, useState } from 'react';
import { login, type LoginState } from '@/app/admin/actions';
import { Icon } from '@/components/Icon';

const field =
  'w-full rounded-xl border border-line bg-white px-4 py-3 text-ink outline-none transition placeholder:text-muted/70 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15';

export function LoginForm({ next }: { next?: string }) {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});
  const [show, setShow] = useState(false);

  return (
    <form action={action} className="space-y-5" noValidate>
      <input type="hidden" name="next" value={next ?? ''} />
      <div>
        <label htmlFor="username" className="mb-1.5 block text-sm font-semibold text-ink">
          Username
        </label>
        <input id="username" name="username" autoComplete="username" required defaultValue={state.username} className={field} placeholder="admin" />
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
          />
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            className="absolute inset-y-1.5 end-1.5 rounded-lg px-3 text-xs font-semibold text-brand-700 hover:bg-brand-50"
            aria-pressed={show}
          >
            {show ? 'Hide' : 'Show'}
          </button>
        </div>
      </div>

      {state.error ? (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 ring-1 ring-red-200">
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-6 py-3.5 font-semibold text-white shadow-lg shadow-brand-900/10 transition hover:scale-[1.02] hover:bg-brand-600 disabled:opacity-60"
      >
        <Icon name="lock" className="size-5" />
        {pending ? 'Signing in…' : 'Sign in'}
      </button>
    </form>
  );
}
