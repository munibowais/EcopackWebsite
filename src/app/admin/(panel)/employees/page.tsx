import type { Metadata } from 'next';
import Link from 'next/link';
import { EmployeeTable, type EmployeeRow } from '@/components/admin/EmployeeTable';
import { PageHeader } from '@/components/admin/ui';
import { Icon } from '@/components/Icon';
import { gratuity, leaveBalance, pkNow, pkr, todayStatus } from '@/content/admin/employees';
import { departmentsOf, listEmployees } from '@/lib/admin/employeeStore';
import { verifySession } from '@/lib/admin/session';

export const metadata: Metadata = { title: 'Employees' };

export default async function EmployeesPage() {
  await verifySession();
  const now = pkNow();
  const employees = await listEmployees();

  const rows: EmployeeRow[] = employees.map((e) => {
    const g = gratuity(e, now);
    const left = Object.fromEntries(leaveBalance(e).map((b) => [b.type, `${b.left}`])) as EmployeeRow['leaves'];
    return {
      id: e.id,
      name: e.name,
      designation: e.designation,
      department: e.department,
      email: e.email,
      age: e.age,
      offDay: e.offDay,
      shift: `${e.shiftStart}–${e.shiftEnd}`,
      punchIn: e.punchIn,
      status: todayStatus(e, now),
      gratuity: pkr(g.amount),
      gratuityValue: g.amount,
      serviceYears: g.years,
      leaves: left,
      pending: e.applications.filter((a) => a.status === 'pending').length,
    };
  });

  return (
    <>
      <PageHeader title="Employees" intro="Profiles, today’s punch-in, leave left this year and accrued gratuity. Open a name for the full profile.">
        <Link
          href="/admin/employees/new"
          className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-brand-500 px-5 py-3 font-semibold text-white shadow-lg shadow-brand-900/15 transition duration-300 hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-xl"
        >
          <span aria-hidden="true" className="csr-sheen pointer-events-none absolute inset-y-0 -start-1/4 w-1/5 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
          <Icon name="plus" className="size-5 transition duration-300 group-hover:rotate-90" />
          Add new employee
        </Link>
      </PageHeader>
      <EmployeeTable rows={rows} departments={departmentsOf(employees)} />
    </>
  );
}
