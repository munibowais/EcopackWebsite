'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Icon } from '@/components/Icon';
import type { DayStatus } from '@/content/admin/employees';
import { Avatar, DayBadge } from './ui';

export type EmployeeRow = {
  id: string;
  name: string;
  designation: string;
  department: string;
  email: string;
  age: number;
  offDay: string;
  shift: string;
  punchIn: string | null;
  status: DayStatus;
  gratuity: string;
  gratuityValue: number;
  serviceYears: number;
  leaves: { casual: string; annual: string; medical: string };
  pending: number;
};

type SortKey = 'name' | 'age' | 'gratuityValue' | 'punchIn';

export function EmployeeTable({ rows, departments }: { rows: EmployeeRow[]; departments: string[] }) {
  const [q, setQ] = useState('');
  const [dept, setDept] = useState('');
  const [sort, setSort] = useState<{ key: SortKey; dir: 1 | -1 }>({ key: 'name', dir: 1 });

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return rows
      .filter((r) => (!dept || r.department === dept) && (!needle || `${r.name} ${r.email} ${r.designation} ${r.id}`.toLowerCase().includes(needle)))
      .sort((a, b) => {
        const x = a[sort.key] ?? '';
        const y = b[sort.key] ?? '';
        return (x < y ? -1 : x > y ? 1 : 0) * sort.dir;
      });
  }, [rows, q, dept, sort]);

  const sortBtn = (key: SortKey, label: string) => (
    <button
      type="button"
      onClick={() => setSort((s) => ({ key, dir: s.key === key ? ((-s.dir) as 1 | -1) : 1 }))}
      className="inline-flex items-center gap-1 font-semibold hover:text-brand-700"
      aria-label={`Sort by ${label}`}
    >
      {label}
      <Icon name="chevron-down" className={`size-3.5 transition ${sort.key === key ? 'opacity-100' : 'opacity-30'} ${sort.key === key && sort.dir === -1 ? 'rotate-180' : ''}`} />
    </button>
  );

  return (
    <div className="rounded-3xl bg-white ring-1 ring-line">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3 border-b border-line p-4 md:p-5">
        <label className="relative min-w-56 flex-1">
          <span className="sr-only">Search employees</span>
          <Icon name="search" className="pointer-events-none absolute start-3.5 top-1/2 size-4.5 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search name, email, designation or ID"
            className="w-full rounded-full border border-line bg-surface py-2.5 pe-4 ps-10 text-sm outline-none focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/15"
          />
        </label>
        <label>
          <span className="sr-only">Department</span>
          <select
            value={dept}
            onChange={(e) => setDept(e.target.value)}
            className="rounded-full border border-line bg-surface px-4 py-2.5 text-sm font-medium outline-none focus:border-brand-500"
          >
            <option value="">All departments</option>
            {departments.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </label>
        <p className="text-sm text-muted" aria-live="polite">
          {shown.length} of {rows.length}
        </p>
      </div>

      {/* Table (scrolls sideways on small screens) */}
      <div className="relative overflow-x-auto">
        <table className="w-full min-w-[68rem] text-start text-sm">
          <thead className="bg-surface text-xs uppercase tracking-wider text-muted">
            <tr className="[&>th]:px-4 [&>th]:py-3 [&>th]:text-start">
              <th>{sortBtn('name', 'Employee')}</th>
              <th>Email</th>
              <th>{sortBtn('age', 'Age')}</th>
              <th>Off day</th>
              <th>{sortBtn('punchIn', 'Punch-in')}</th>
              <th>Status</th>
              <th title="Days left this year">Leave left (C / A / M)</th>
              <th>{sortBtn('gratuityValue', 'Gratuity')}</th>
              <th>
                <span className="sr-only">Open</span>
              </th>
            </tr>
          </thead>
          <tbody className="ad-stagger divide-y divide-line">
            {shown.map((r) => (
              <tr key={r.id} className="group transition hover:bg-brand-50/60 [&>td]:px-4 [&>td]:py-3">
                <td>
                  <div className="flex items-center gap-3">
                    <Avatar name={r.name} />
                    <div className="min-w-0">
                      <Link href={`/admin/employees/${r.id}`} className="font-semibold text-ink hover:text-brand-700">
                        {r.name}
                      </Link>
                      <p className="text-xs text-muted">
                        {r.id} · {r.designation}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="text-body">{r.email}</td>
                <td className="tabular-nums">{r.age}</td>
                <td>{r.offDay}</td>
                <td className="tabular-nums">
                  <span className="font-semibold text-ink">{r.punchIn ?? '—'}</span>
                  <span className="block text-xs text-muted">Shift {r.shift}</span>
                </td>
                <td>
                  <DayBadge status={r.status} />
                </td>
                <td className="tabular-nums">
                  {r.leaves.casual} / {r.leaves.annual} / {r.leaves.medical}
                  {r.pending ? <span className="ms-2 rounded-full bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-700">{r.pending} pending</span> : null}
                </td>
                <td className="tabular-nums">
                  <span className="font-semibold text-ink">{r.gratuity}</span>
                  <span className="block text-xs text-muted">{r.serviceYears} yrs service</span>
                </td>
                <td className="text-end">
                  <Link href={`/admin/employees/${r.id}`} className="inline-grid size-9 place-items-center rounded-full ring-1 ring-line hover:bg-brand-500 hover:text-white hover:ring-brand-500" aria-label={`Open ${r.name}’s profile`}>
                    <Icon name="arrow-right" className="size-4" />
                  </Link>
                </td>
              </tr>
            ))}
            {shown.length === 0 ? (
              <tr>
                <td colSpan={9} className="px-4 py-10 text-center text-muted">
                  No employees match your search.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
