import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { EMPLOYEES, type Employee } from '@/content/admin/employees';

/**
 * Employees added from the staff portal are saved as JSON on the server, next to the built-in demo list.
 * The folder is ADMIN_DATA_DIR, or ./data in the project. It is not in git, so it must survive redeploys
 * on the host (keep it outside the deploy folder, or back it up). Swap for a real database before go-live.
 */
const DATA_DIR = process.env.ADMIN_DATA_DIR || path.join(process.cwd(), 'data');
const FILE = path.join(DATA_DIR, 'employees.json');

async function readAdded(): Promise<Employee[]> {
  try {
    const parsed: unknown = JSON.parse(await readFile(FILE, 'utf8'));
    return Array.isArray(parsed) ? (parsed as Employee[]) : [];
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === 'ENOENT') return [];
    throw err;
  }
}

/** Built-in employees followed by those added in the portal. */
export async function listEmployees(): Promise<Employee[]> {
  return [...EMPLOYEES, ...(await readAdded())];
}

export async function findEmployee(id: string): Promise<Employee | undefined> {
  return (await listEmployees()).find((e) => e.id === id);
}

export const departmentsOf = (list: Employee[]) => [...new Set(list.map((e) => e.department))].sort();

// One write at a time, so two people adding at once cannot get the same ID or lose an entry.
let queue: Promise<unknown> = Promise.resolve();

export type NewEmployee = Omit<Employee, 'id' | 'punchIn' | 'leaveUsed' | 'applications'>;

export function addEmployee(input: NewEmployee): Promise<Employee> {
  const run = queue.then(async () => {
    const added = await readAdded();
    const all = [...EMPLOYEES, ...added];
    if (all.some((e) => e.email.toLowerCase() === input.email.toLowerCase())) throw new DuplicateEmailError();
    const next = Math.max(1000, ...all.map((e) => Number(e.id.replace(/\D/g, '')) || 0)) + 1;
    const employee: Employee = { ...input, id: `EP-${next}`, punchIn: null, leaveUsed: { casual: 0, annual: 0, medical: 0 }, applications: [] };
    await mkdir(DATA_DIR, { recursive: true });
    const tmp = `${FILE}.${process.pid}.tmp`;
    await writeFile(tmp, JSON.stringify([...added, employee], null, 2), 'utf8');
    await rename(tmp, FILE);
    return employee;
  });
  queue = run.catch(() => undefined);
  return run;
}

export class DuplicateEmailError extends Error {
  constructor() {
    super('An employee with this email already exists.');
  }
}
