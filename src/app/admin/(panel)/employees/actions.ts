'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import type { Weekday } from '@/content/admin/employees';
import { addEmployee, DuplicateEmailError, type NewEmployee } from '@/lib/admin/employeeStore';
import { verifySession } from '@/lib/admin/session';

export type EmployeeField = keyof NewEmployee;
export type AddEmployeeState = { errors?: Partial<Record<EmployeeField, string>>; values?: Partial<Record<EmployeeField, string>>; formError?: string; attempt?: number };

const WEEKDAYS: Weekday[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const FIELDS: EmployeeField[] = ['name', 'designation', 'department', 'location', 'email', 'phone', 'age', 'joined', 'basicSalary', 'offDay', 'shiftStart', 'shiftEnd'];
const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;

export async function addEmployeeAction(_prev: AddEmployeeState, formData: FormData): Promise<AddEmployeeState> {
  await verifySession();

  const values = Object.fromEntries(
    FIELDS.map((f) => [
      f,
      String(formData.get(f) ?? '')
        .trim()
        .slice(0, 120),
    ]),
  ) as Record<EmployeeField, string>;
  const errors: Partial<Record<EmployeeField, string>> = {};
  const text = (f: EmployeeField, label: string, min = 2) => {
    if (values[f].length < min) errors[f] = `Enter the ${label}.`;
  };

  text('name', 'full name');
  text('designation', 'job title');
  text('department', 'department');
  text('location', 'work location');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Enter a valid email address.';
  if (!/^\+?[\d\s-]{7,20}$/.test(values.phone)) errors.phone = 'Enter a valid phone number, e.g. +92 300 1234567.';

  const age = Number(values.age);
  if (!Number.isInteger(age) || age < 18 || age > 70) errors.age = 'Age must be between 18 and 70.';

  const today = new Date().toISOString().slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(values.joined) || Number.isNaN(Date.parse(values.joined))) errors.joined = 'Choose the joining date.';
  else if (values.joined > today) errors.joined = 'The joining date can’t be in the future.';

  const salary = Number(values.basicSalary.replace(/,/g, ''));
  if (!Number.isFinite(salary) || salary < 1000 || salary > 10_000_000) errors.basicSalary = 'Enter the monthly basic salary in PKR.';

  if (!WEEKDAYS.includes(values.offDay as Weekday)) errors.offDay = 'Choose the weekly off day.';
  if (!TIME.test(values.shiftStart)) errors.shiftStart = 'Choose the shift start time.';
  if (!TIME.test(values.shiftEnd)) errors.shiftEnd = 'Choose the shift end time.';
  else if (!errors.shiftStart && values.shiftEnd <= values.shiftStart) errors.shiftEnd = 'The shift must end after it starts.';

  if (Object.keys(errors).length) return { errors, values, attempt: Date.now() };

  let id: string;
  try {
    const e = await addEmployee({
      name: values.name,
      designation: values.designation,
      department: values.department,
      location: values.location,
      email: values.email.toLowerCase(),
      phone: values.phone,
      age,
      joined: values.joined,
      basicSalary: Math.round(salary),
      offDay: values.offDay as Weekday,
      shiftStart: values.shiftStart,
      shiftEnd: values.shiftEnd,
    });
    id = e.id;
  } catch (err) {
    if (err instanceof DuplicateEmailError) return { errors: { email: err.message }, values, attempt: Date.now() };
    console.error('Adding employee failed', err);
    return { formError: 'The employee could not be saved. Please try again.', values, attempt: Date.now() };
  }

  revalidatePath('/admin', 'layout');
  redirect(`/admin/employees/${id}?added=1`);
}
