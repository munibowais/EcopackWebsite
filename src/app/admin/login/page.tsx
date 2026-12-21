import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { LoginForm } from '@/components/admin/LoginForm';
import { Icon } from '@/components/Icon';
import { Logo } from '@/components/layout/Logo';
import { DEMO_PASSWORD, DEMO_USERNAME, usingDemoCredentials } from '@/lib/admin/credentials';
import { readSession } from '@/lib/admin/session';

export const metadata: Metadata = { title: 'Sign in' };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  if (await readSession()) redirect('/admin');
  const { next } = await searchParams;
  const demo = usingDemoCredentials();

  return (
    <main className="grid min-h-dvh lg:grid-cols-[1.05fr_1fr]">
      {/* Brand panel */}
      <section className="relative isolate hidden overflow-hidden bg-navy-900 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div aria-hidden="true" className="csr-blob absolute -end-32 -top-32 -z-10 size-[30rem] rounded-full bg-lime-400/15 blur-3xl" />
        <div aria-hidden="true" className="csr-blob csr-blob-2 absolute -bottom-40 -start-20 -z-10 size-[28rem] rounded-full bg-brand-500/25 blur-3xl" />
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          {Array.from({ length: 16 }, (_, i) => (
            <span
              key={i}
              className="lp-float absolute bottom-0 rounded-full bg-lime-300/20"
              style={{ left: `${(i * 37) % 100}%`, width: 6 + (i % 5) * 4, height: 6 + (i % 5) * 4, '--d': `${(i * 0.9) % 8}s`, '--t': `${8 + (i % 4) * 2}s` } as React.CSSProperties}
            />
          ))}
        </span>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,rgb(255_255_255/0.07)_1px,transparent_0)] bg-[length:24px_24px]" />
        <Logo onDark id="admin-logo-brand" className="self-start" svgClassName="h-12 w-auto" homeHref="/" />
        <div className="ad-stagger">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-lime-300">Staff Portal</p>
          <h1 className="mt-4 max-w-md font-display text-4xl font-bold leading-tight text-white">People, attendance and investor documents in one place.</h1>
          <ul className="ad-stagger mt-8 space-y-3 text-white/80">
            {['Employee profiles, attendance and leave', 'Leave applications at a glance', 'Financial report uploads (coming soon)'].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="ad-pop grid size-6 place-items-center rounded-full bg-lime-400 text-navy-900">
                  <Icon name="check" className="size-4" />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-sm text-white/50">Authorised EcoPack staff only.</p>
      </section>

      {/* Form */}
      <section className="flex flex-col justify-center px-5 py-12 sm:px-10">
        <div className="ad-stagger mx-auto w-full max-w-md">
          <div className="lg:hidden">
            <Logo id="admin-logo-mobile" svgClassName="h-11 w-auto" homeHref="/" />
          </div>
          <span className="mt-8 inline-grid size-14 place-items-center rounded-2xl bg-brand-50 text-brand-600 lg:mt-0">
            <Icon name="lock" className="csr-bob size-7" />
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold text-ink">Sign in</h2>
          <p className="mt-2 text-muted">Use your staff account to open the portal.</p>

          {demo ? (
            <div className="mt-6 rounded-2xl border border-dashed border-lime-500 bg-lime-50 px-4 py-3 text-sm text-ink">
              <p className="font-semibold">Demo account</p>
              <p className="mt-1 text-body">
                Username <code className="rounded bg-white px-1.5 py-0.5 font-semibold">{DEMO_USERNAME}</code> · Password{' '}
                <code className="rounded bg-white px-1.5 py-0.5 font-semibold">{DEMO_PASSWORD}</code>
              </p>
            </div>
          ) : null}

          <div className="mt-8">
            <LoginForm next={next} />
          </div>

          <Link href="/" className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:underline">
            <Icon name="arrow-right" className="size-4 rotate-180 transition group-hover:-translate-x-1" />
            Back to the website
          </Link>
        </div>
      </section>
    </main>
  );
}
