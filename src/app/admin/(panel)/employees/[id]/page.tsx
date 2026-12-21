import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Avatar, Card, DayBadge, LeaveStatusBadge, LeaveTypeTag, leaveBarTone } from '@/components/admin/ui';
import { Icon } from '@/components/Icon';
import { LEAVE_LABEL, attendanceHistory, formatDate, gratuity, leaveBalance, leaveDays, pkNow, pkr, serviceYears, todayStatus } from '@/content/admin/employees';
import { findEmployee } from '@/lib/admin/employeeStore';
import { verifySession } from '@/lib/admin/session';

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ added?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const e = await findEmployee((await params).id);
  return { title: e ? e.name : 'Employee not found' };
}

export default async function EmployeeProfilePage({ params, searchParams }: Props) {
  await verifySession();
  const e = await findEmployee((await params).id);
  if (!e) notFound();
  const added = (await searchParams).added === '1';

  const now = pkNow();
  const status = todayStatus(e, now);
  const g = gratuity(e, now);
  const balance = leaveBalance(e);
  const history = attendanceHistory(e, 10, now);
  const apps = [...e.applications].sort((a, b) => b.from.localeCompare(a.from));

  const facts: [string, React.ReactNode][] = [
    ['Employee ID', e.id],
    [
      'Email',
      <a key="m" href={`mailto:${e.email}`} className="text-brand-700 hover:underline">
        {e.email}
      </a>,
    ],
    [
      'Phone',
      <span key="p" dir="ltr">
        {e.phone}
      </span>,
    ],
    ['Age', `${e.age} years`],
    ['Department', e.department],
    ['Location', e.location],
    ['Joined', formatDate(e.joined)],
    ['Service', `${serviceYears(e, now)} completed years`],
  ];

  return (
    <>
      <Link href="/admin/employees" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:underline">
        <Icon name="arrow-right" className="size-4 rotate-180" /> All employees
      </Link>

      {added ? (
        <p role="status" className="ad-swap mb-6 flex items-center gap-3 rounded-2xl bg-brand-50 px-4 py-3 font-medium text-brand-800 ring-1 ring-brand-200">
          <span className="ad-pop grid size-8 shrink-0 place-items-center rounded-full bg-brand-500 text-white">
            <Icon name="check" className="size-4" strokeWidth={2.5} />
          </span>
          {e.name} has been added as {e.id}.
        </p>
      ) : null}

      {/* Profile header */}
      <section className="relative isolate overflow-hidden rounded-3xl bg-navy-900 p-6 text-white md:p-8">
        <div aria-hidden="true" className="absolute -end-24 -top-24 -z-10 size-80 rounded-full bg-lime-400/15 blur-3xl" />
        <div className="flex flex-wrap items-center gap-5">
          <Avatar name={e.name} size="lg" />
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-2xl font-bold text-white md:text-3xl">{e.name}</h1>
            <p className="mt-1 text-white/75">
              {e.designation} · {e.department}
            </p>
          </div>
          <div className="rounded-2xl bg-white/[0.07] px-5 py-3 ring-1 ring-white/10">
            <p className="text-xs uppercase tracking-wider text-white/60">Today</p>
            <div className="mt-1 flex items-center gap-3">
              <span className="font-display text-2xl font-bold tabular-nums">{status === 'present' || status === 'late' ? e.punchIn : '—'}</span>
              <DayBadge status={status} />
            </div>
          </div>
        </div>
      </section>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card title="Profile" icon="user" className="xl:col-span-2">
          <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{k}</dt>
                <dd className="mt-1 font-medium text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </Card>

        <Card title="Shift" icon="clock">
          <dl className="space-y-4">
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Working hours</dt>
              <dd className="font-semibold tabular-nums text-ink">
                {e.shiftStart} – {e.shiftEnd}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Weekly off day</dt>
              <dd className="font-semibold text-ink">{e.offDay}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-muted">Today’s punch-in</dt>
              <dd className="font-semibold tabular-nums text-ink">{e.punchIn ?? 'Not punched in'}</dd>
            </div>
          </dl>
        </Card>

        <Card title="Leave balance" icon="calendar">
          <p className="-mt-2 mb-4 text-sm text-muted">This calendar year</p>
          <ul className="space-y-4">
            {balance.map((b) => (
              <li key={b.type}>
                <div className="flex items-baseline justify-between text-sm">
                  <span className="font-semibold text-ink">{LEAVE_LABEL[b.type]}</span>
                  <span className="text-muted">
                    <span className="font-display text-lg font-bold text-ink">{b.left}</span> of {b.total} left
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-surface">
                  <div className={`ad-bar h-full rounded-full ${leaveBarTone[b.type]}`} style={{ width: `${(b.used / b.total) * 100}%` }} />
                </div>
                <p className="mt-1 text-xs text-muted">{b.used} used</p>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Gratuity" icon="briefcase">
          <p className="font-display text-3xl font-bold text-ink">{pkr(g.amount)}</p>
          <p className="mt-1 text-sm text-muted">Accrued to date</p>
          <dl className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Basic salary (monthly)</dt>
              <dd className="font-semibold tabular-nums text-ink">{pkr(e.basicSalary)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Completed years</dt>
              <dd className="font-semibold tabular-nums text-ink">{g.years}</dd>
            </div>
          </dl>
          <p className="mt-4 rounded-xl bg-surface px-3 py-2 text-xs text-muted">One month’s basic salary (30 days’ wages) for each completed year of service.</p>
        </Card>

        <Card title="Last 10 days" icon="chart">
          <ul className="ad-stagger divide-y divide-line text-sm">
            {history.map((d) => (
              <li key={d.date} className="flex items-center justify-between gap-3 py-2">
                <span className="w-24 text-muted">
                  {d.weekday.slice(0, 3)}, {formatDate(d.date).replace(/ \d{4}$/, '')}
                </span>
                <span className="flex-1 text-center font-medium tabular-nums text-ink">{d.punchIn ? `${d.punchIn} – ${d.punchOut}` : '—'}</span>
                <DayBadge status={d.status} />
              </li>
            ))}
          </ul>
          {history.length === 0 ? <p className="text-sm text-muted">No attendance yet. Joined {formatDate(e.joined)}.</p> : null}
        </Card>
      </div>

      <Card title="Leave applications" icon="document" className="mt-6">
        {apps.length === 0 ? (
          <p className="text-muted">No leave applications this year.</p>
        ) : (
          <div className="-mx-5 overflow-x-auto md:-mx-6">
            <table className="w-full min-w-[44rem] text-sm">
              <thead className="bg-surface text-xs uppercase tracking-wider text-muted">
                <tr className="[&>th]:px-5 [&>th]:py-3 [&>th]:text-start md:[&>th]:px-6">
                  <th>Ref</th>
                  <th>Type</th>
                  <th>Dates</th>
                  <th>Days</th>
                  <th>Reason</th>
                  <th>Applied</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody className="ad-stagger divide-y divide-line">
                {apps.map((a) => (
                  <tr key={a.id} className="[&>td]:px-5 [&>td]:py-3 md:[&>td]:px-6">
                    <td className="text-muted">{a.id}</td>
                    <td>
                      <LeaveTypeTag type={a.type} />
                    </td>
                    <td className="whitespace-nowrap text-ink">
                      {formatDate(a.from)}
                      {a.to !== a.from ? ` – ${formatDate(a.to)}` : ''}
                    </td>
                    <td className="tabular-nums">{leaveDays(a)}</td>
                    <td className="text-body">{a.reason}</td>
                    <td className="whitespace-nowrap text-muted">{formatDate(a.appliedOn)}</td>
                    <td>
                      <LeaveStatusBadge status={a.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </>
  );
}
