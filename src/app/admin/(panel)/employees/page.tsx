import type { Metadata } from 'next';
import { EmployeeTable, type EmployeeRow } from '@/components/admin/EmployeeTable';
import { PageHeader } from '@/components/admin/ui';
import { DEPARTMENTS, EMPLOYEES, gratuity, leaveBalance, pkNow, pkr, todayStatus } from '@/content/admin/employees';
import { verifySession } from '@/lib/admin/session';

export const metadata: Metadata = { title: 'Employees' };

export default async function EmployeesPage() {
  await verifySession();
  const now = pkNow();

  const rows: EmployeeRow[] = EMPLOYEES.map((e) => {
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
      <PageHeader title="Employees" intro="Profiles, today’s punch-in, leave left this year and accrued gratuity. Open a name for the full profile." />
      <EmployeeTable rows={rows} departments={DEPARTMENTS} />
    </>
  );
}
