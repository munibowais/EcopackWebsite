import type { Metadata } from 'next';
import Link from 'next/link';
import { Avatar, Card, DayBadge, LeaveStatusBadge, LeaveTypeTag, PageHeader } from '@/components/admin/ui';
import { Icon } from '@/components/Icon';
import { CountUp } from '@/components/inner/CountUp';
import { formatDate, leaveDays, pkNow, todayStatus } from '@/content/admin/employees';
import { FINANCIAL_REPORTS } from '@/content/investors';
import { departmentsOf, listEmployees } from '@/lib/admin/employeeStore';
import { verifySession } from '@/lib/admin/session';

export const metadata: Metadata = { title: 'Dashboard' };

export default async function DashboardPage() {
  const session = await verifySession();
  const EMPLOYEES = await listEmployees();
  const DEPARTMENTS = departmentsOf(EMPLOYEES);
  const now = pkNow();
  const today = EMPLOYEES.map((e) => ({ e, status: todayStatus(e, now) }));
  const count = (s: string) => today.filter((t) => t.status === s).length;
  const pending = EMPLOYEES.flatMap((e) => e.applications.filter((a) => a.status === 'pending').map((a) => ({ e, a }))).sort((x, y) => x.a.from.localeCompare(y.a.from));
  const reports = FINANCIAL_REPORTS.reduce((n, y) => n + y.docs.length, 0);

  const stats = [
    { label: 'Employees', value: EMPLOYEES.length, icon: 'people' as const, tone: 'bg-brand-50 text-brand-600' },
    { label: 'Present today', value: count('present') + count('late'), icon: 'check-badge' as const, tone: 'bg-lime-100 text-lime-700' },
    { label: 'Late today', value: count('late'), icon: 'clock' as const, tone: 'bg-amber-50 text-amber-600' },
    { label: 'On leave today', value: count('on-leave'), icon: 'calendar' as const, tone: 'bg-sky-50 text-sky-600' },
    { label: 'Pending leave requests', value: pending.length, icon: 'document' as const, tone: 'bg-red-50 text-red-600' },
  ];

  return (
    <>
      <PageHeader
        title={`Good ${now.getHours() < 12 ? 'morning' : now.getHours() < 17 ? 'afternoon' : 'evening'}, ${session.username}`}
        intro={`${now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} · Pakistan time`}
      />

      <ul className="ad-stagger grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
        {stats.map((s) => (
          <li key={s.label} className="group rounded-3xl bg-white p-5 ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/10 hover:ring-brand-200">
            <span className={`grid size-10 place-items-center rounded-xl transition duration-300 group-hover:rotate-6 group-hover:scale-110 ${s.tone}`}>
              <Icon name={s.icon} className="size-5" />
            </span>
            <CountUp text={String(s.value)} className="mt-4 block font-display text-3xl font-bold text-ink" />
            <p className="mt-0.5 text-sm text-muted">{s.label}</p>
          </li>
        ))}
      </ul>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Card
          title="Today’s attendance"
          icon="clock"
          action={
            <Link href="/admin/employees" className="text-sm font-semibold text-brand-700 hover:underline">
              All employees
            </Link>
          }
        >
          <div aria-hidden="true" className="-mx-2 flex items-center gap-3 border-b border-line px-2 pb-2 text-xs font-semibold uppercase tracking-wider text-muted">
            <span className="flex-1">Employee</span>
            <span className="hidden w-20 text-center sm:block">Shift</span>
            <span className="w-20 text-center">Punch-in</span>
            <span className="w-24 text-end">Status</span>
          </div>
          <ul className="ad-stagger divide-y divide-line">
            {today.map(({ e, status }) => (
              <li key={e.id} className="group -mx-2 flex items-center gap-3 rounded-xl px-2 py-3 transition hover:bg-brand-50/60">
                <Avatar name={e.name} />
                <div className="min-w-0 flex-1">
                  <Link href={`/admin/employees/${e.id}`} className="block truncate font-semibold text-ink hover:text-brand-700">
                    {e.name}
                  </Link>
                  <p className="truncate text-sm text-muted">{e.department}</p>
                </div>
                <p className="hidden w-20 text-center text-sm tabular-nums text-muted sm:block">
                  {e.shiftStart}
                </p>
                <p className="w-20 text-center font-display font-semibold text-ink tabular-nums">{status === 'present' || status === 'late' ? e.punchIn : '—'}</p>
                <div className="w-24 text-end">
                  <DayBadge status={status} />
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <div className="space-y-6">
          <Card
            title="Pending leave requests"
            icon="calendar"
            action={
              <Link href="/admin/leaves" className="text-sm font-semibold text-brand-700 hover:underline">
                View all
              </Link>
            }
          >
            {pending.length === 0 ? (
              <p className="text-muted">Nothing waiting for approval.</p>
            ) : (
              <ul className="ad-stagger space-y-3">
                {pending.map(({ e, a }) => (
                  <li key={a.id} className="rounded-2xl bg-surface p-4 transition hover:-translate-y-0.5 hover:bg-amber-50/60 hover:shadow-md">
                    <div className="flex items-center justify-between gap-3">
                      <Link href={`/admin/employees/${e.id}`} className="font-semibold text-ink hover:text-brand-700">
                        {e.name}
                      </Link>
                      <LeaveStatusBadge status={a.status} />
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                      <LeaveTypeTag type={a.type} />
                      <span>
                        {formatDate(a.from)}
                        {a.to !== a.from ? ` – ${formatDate(a.to)}` : ''} · {leaveDays(a)} {leaveDays(a) === 1 ? 'day' : 'days'}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card title="Departments" icon="building">
            <ul className="space-y-3">
              {DEPARTMENTS.map((d, i) => {
                const n = EMPLOYEES.filter((e) => e.department === d).length;
                return (
                  <li key={d}>
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-ink">{d}</span>
                      <span className="text-muted">{n}</span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-surface">
                      <div
                        className="ad-bar h-full rounded-full bg-gradient-to-r from-brand-500 to-lime-400"
                        style={{ width: `${(n / EMPLOYEES.length) * 100}%`, animationDelay: `${0.3 + i * 0.08}s` }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          </Card>

          <Link
            href="/admin/reports"
            className="group relative flex items-center gap-4 overflow-hidden rounded-3xl bg-navy-900 p-5 text-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/20"
          >
            <span aria-hidden="true" className="csr-sheen pointer-events-none absolute inset-y-0 -start-1/4 w-1/5 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <span className="grid size-12 place-items-center rounded-2xl bg-lime-400 text-navy-900 transition group-hover:-translate-y-0.5 group-hover:rotate-6">
              <Icon name="upload" className="csr-bob size-6" />
            </span>
            <span className="flex-1">
              <span className="block font-display font-bold">Financial reports</span>
              <span className="text-sm text-white/70">{reports} reports published · uploads coming soon</span>
            </span>
            <Icon name="arrow-right" className="size-5 text-lime-300 transition group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </>
  );
}
