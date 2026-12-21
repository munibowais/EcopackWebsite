'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon, type IconName } from '@/components/Icon';

export const ADMIN_NAV: { href: string; label: string; icon: IconName; badge?: string }[] = [
  { href: '/admin', label: 'Dashboard', icon: 'grid' },
  { href: '/admin/employees', label: 'Employees', icon: 'people' },
  { href: '/admin/leaves', label: 'Leave applications', icon: 'calendar' },
  { href: '/admin/reports', label: 'Financial reports', icon: 'upload', badge: 'Soon' },
];

const isActive = (path: string, href: string) => (href === '/admin' ? path === '/admin' : path === href || path.startsWith(`${href}/`));

/** Sidebar links on large screens, a scrollable tab row on small ones. */
export function AdminNav({ variant }: { variant: 'side' | 'tabs' }) {
  const path = usePathname();
  if (variant === 'tabs') {
    return (
      <nav aria-label="Portal sections" className="-mx-5 overflow-x-auto px-5 [scrollbar-width:none]">
        <ul className="flex gap-2">
          {ADMIN_NAV.map((n) => (
            <li key={n.href} className="shrink-0">
              <Link
                href={n.href}
                aria-current={isActive(path, n.href) ? 'page' : undefined}
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-body ring-1 ring-line transition duration-300 active:scale-95 aria-[current=page]:bg-navy-900 aria-[current=page]:text-lime-300 aria-[current=page]:ring-navy-900"
              >
                <Icon name={n.icon} className="size-4" />
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    );
  }
  return (
    <nav aria-label="Portal sections">
      <ul className="ad-stagger space-y-1">
        {ADMIN_NAV.map((n) => (
          <li key={n.href}>
            <Link
              href={n.href}
              aria-current={isActive(path, n.href) ? 'page' : undefined}
              className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-white/70 transition duration-300 hover:translate-x-1 hover:bg-white/[0.08] hover:text-white aria-[current=page]:translate-x-0 aria-[current=page]:bg-lime-400 aria-[current=page]:text-navy-900 aria-[current=page]:shadow-lg aria-[current=page]:shadow-lime-400/20"
            >
              <Icon name={n.icon} className="size-5 transition duration-300 group-hover:scale-110" />
              <span className="flex-1">{n.label}</span>
              {n.badge ? (
                <span className="rounded-full bg-white/10 px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-lime-300 group-aria-[current=page]:bg-navy-900/10 group-aria-[current=page]:text-navy-900">
                  {n.badge}
                </span>
              ) : null}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
