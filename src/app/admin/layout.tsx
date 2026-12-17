import type { Metadata } from 'next';

/** Staff area: never indexed, never cached by shared caches. Public-site chrome is not used here. */
export const metadata: Metadata = {
  title: { default: 'Staff Portal', template: '%s | EcoPack Staff Portal' },
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-dvh bg-[#f3f6f4] text-body">{children}</div>;
}
