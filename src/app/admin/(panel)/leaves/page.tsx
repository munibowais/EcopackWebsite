import type { Metadata } from 'next';
import Link from 'next/link';
import { Avatar, LeaveStatusBadge, LeaveTypeTag, PageHeader } from '@/components/admin/ui';
import { LEAVE_LABEL, formatDate, leaveDays, type LeaveStatus, type LeaveType } from '@/content/admin/employees';
import { listEmployees } from '@/lib/admin/employeeStore';
import { verifySession } from '@/lib/admin/session';

export const metadata: Metadata = { title: 'Leave applications' };

const ORDER: Record<LeaveStatus, number> = { pending: 0, approved: 1, rejected: 2 };

export default async function LeavesPage() {
  await verifySession();
  const all = (await listEmployees()).flatMap((e) => e.applications.map((a) => ({ e, a }))).sort(
    (x, y) => ORDER[x.a.status] - ORDER[y.a.status] || y.a.from.localeCompare(x.a.from),
  );
  const daysBy = (t: LeaveType) => all.filter(({ a }) => a.type === t && a.status === 'approved').reduce((n, { a }) => n + leaveDays(a), 0);

  return (
    <>
      <PageHeader title="Leave applications" intro="Casual, annual and medical leave requests from all departments. Approving and rejecting will be switched on with the real HR data." />

      <ul className="ad-stagger mb-6 grid gap-4 sm:grid-cols-3">
        {(['casual', 'annual', 'medical'] as LeaveType[]).map((t) => (
          <li key={t} className="rounded-3xl bg-white p-5 ring-1 ring-line transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/10">
            <LeaveTypeTag type={t} />
            <p className="mt-3 font-display text-3xl font-bold text-ink">{daysBy(t)}</p>
            <p className="text-sm text-muted">{LEAVE_LABEL[t]} leave days approved</p>
          </li>
        ))}
      </ul>

      <div className="overflow-x-auto rounded-3xl bg-white ring-1 ring-line">
        <table className="w-full min-w-[60rem] text-sm">
          <thead className="bg-surface text-xs uppercase tracking-wider text-muted">
            <tr className="[&>th]:px-5 [&>th]:py-3 [&>th]:text-start">
              <th>Employee</th>
              <th>Type</th>
              <th>Dates</th>
              <th>Days</th>
              <th>Reason</th>
              <th>Applied</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody className="ad-stagger divide-y divide-line">
            {all.map(({ e, a }) => (
              <tr key={a.id} className="transition hover:bg-brand-50/60 [&>td]:px-5 [&>td]:py-3">
                <td>
                  <div className="flex items-center gap-3">
                    <Avatar name={e.name} />
                    <div>
                      <Link href={`/admin/employees/${e.id}`} className="font-semibold text-ink hover:text-brand-700">
                        {e.name}
                      </Link>
                      <p className="text-xs text-muted">
                        {a.id} · {e.department}
                      </p>
                    </div>
                  </div>
                </td>
                <td>
                  <LeaveTypeTag type={a.type} />
                </td>
                <td className="whitespace-nowrap text-ink">
                  {formatDate(a.from)}
                  {a.to !== a.from ? ` – ${formatDate(a.to)}` : ''}
                </td>
                <td className="tabular-nums">{leaveDays(a)}</td>
                <td className="max-w-56 text-body">{a.reason}</td>
                <td className="whitespace-nowrap text-muted">{formatDate(a.appliedOn)}</td>
                <td>
                  <LeaveStatusBadge status={a.status} />
                </td>
                <td>
                  {a.status === 'pending' ? (
                    <div className="flex gap-2" title="Available when HR data is connected">
                      <button type="button" disabled className="rounded-full bg-brand-500 px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-40">
                        Approve
                      </button>
                      <button type="button" disabled className="rounded-full px-3 py-1.5 text-xs font-semibold text-red-700 ring-1 ring-red-200 disabled:opacity-40">
                        Reject
                      </button>
                    </div>
                  ) : (
                    <span className="text-muted">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
