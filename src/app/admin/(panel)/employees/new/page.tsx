import type { Metadata } from 'next';
import Link from 'next/link';
import { AddEmployeeForm } from '@/components/admin/AddEmployeeForm';
import { PageHeader } from '@/components/admin/ui';
import { Icon } from '@/components/Icon';
import { pkNow } from '@/content/admin/employees';
import { departmentsOf, listEmployees } from '@/lib/admin/employeeStore';
import { verifySession } from '@/lib/admin/session';

export const metadata: Metadata = { title: 'Add employee' };

export default async function NewEmployeePage() {
  await verifySession();
  const employees = await listEmployees();
  const locations = [...new Set(['Hattar Plant', 'Islamabad Head Office', ...employees.map((e) => e.location)])];
  const now = pkNow();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/admin/employees" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:underline">
        <Icon name="arrow-right" className="size-4 rotate-180" /> All employees
      </Link>
      <PageHeader title="Add new employee" intro="Fill in the details below. The employee gets the next free ID and appears straight away in the list, the dashboard and attendance." />
      <AddEmployeeForm departments={departmentsOf(employees)} locations={locations} today={today} />
    </div>
  );
}
