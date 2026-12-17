import Link from 'next/link';
import { AdminNav } from '@/components/admin/AdminNav';
import { Icon } from '@/components/Icon';
import { Logo } from '@/components/layout/Logo';
import { usingDemoCredentials } from '@/lib/admin/credentials';
import { verifySession } from '@/lib/admin/session';
import { logout } from '../actions';

/**
 * Signed-in shell. The check here only decides what the shell shows; every page and action in the
 * portal calls verifySession() itself too (a layout is not re-run on every navigation).
 */
export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const session = await verifySession();
  const demo = usingDemoCredentials();

  return (
    <div className="lg:grid lg:min-h-dvh lg:grid-cols-[17rem_1fr]">
      <aside className="sticky top-0 hidden h-dvh flex-col bg-navy-900 p-5 lg:flex">
        <Logo onDark id="admin-logo-side" svgClassName="h-10 w-auto" homeHref="/admin" label="EcoPack Staff Portal — Dashboard" />
        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-lime-300">Staff Portal</p>
        <div className="mt-8 flex-1">
          <AdminNav variant="side" />
        </div>
        <Link href="/" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-white/60 hover:text-white">
          <Icon name="globe" className="size-4" /> View website
        </Link>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-30 border-b border-line bg-white/90 backdrop-blur">
          <div className="flex items-center justify-between gap-4 px-5 py-3 lg:px-8">
            <div className="lg:hidden">
              <Logo id="admin-logo-top" svgClassName="h-9 w-auto" homeHref="/admin" label="EcoPack Staff Portal — Dashboard" />
            </div>
            <p className="hidden text-sm text-muted lg:block">
              Signed in as <span className="font-semibold text-ink">{session.username}</span>
            </p>
            <div className="flex items-center gap-3">
              {demo ? (
                <span className="hidden rounded-full bg-lime-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-lime-800 sm:inline">Demo data</span>
              ) : null}
              <span className="grid size-9 place-items-center rounded-full bg-brand-500 font-display text-sm font-bold uppercase text-white" aria-hidden="true">
                {session.username.slice(0, 2)}
              </span>
              <form action={logout}>
                <button type="submit" className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-body ring-1 ring-line transition hover:bg-red-50 hover:text-red-700 hover:ring-red-200">
                  <Icon name="logout" className="size-4" />
                  <span className="hidden sm:inline">Sign out</span>
                </button>
              </form>
            </div>
          </div>
          <div className="px-5 pb-3 lg:hidden">
            <AdminNav variant="tabs" />
          </div>
        </header>
        <main className="px-5 py-8 lg:px-8 lg:py-10">{children}</main>
      </div>
    </div>
  );
}
