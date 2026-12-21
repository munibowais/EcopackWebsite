/**
 * DEMO DATA for the admin employee section. Every person, email and number here is made up
 * (emails use the reserved .example domain). Replace with the real HR source before go-live.
 */

export type Weekday = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';
export type LeaveType = 'casual' | 'annual' | 'medical';
export type LeaveStatus = 'pending' | 'approved' | 'rejected';

export type LeaveApplication = {
  id: string;
  type: LeaveType;
  from: string; // YYYY-MM-DD
  to: string;
  reason: string;
  status: LeaveStatus;
  appliedOn: string;
};

export type Employee = {
  id: string;
  name: string;
  designation: string;
  department: string;
  location: string;
  email: string;
  phone: string;
  age: number;
  joined: string; // YYYY-MM-DD
  /** Monthly basic salary in PKR (gratuity is worked out from it). */
  basicSalary: number;
  offDay: Weekday;
  shiftStart: string; // HH:MM
  shiftEnd: string;
  /** Today's punch-in, or null if not punched in. */
  punchIn: string | null;
  /** Leave days used this year, by type. */
  leaveUsed: Record<LeaveType, number>;
  applications: LeaveApplication[];
};

/** Yearly leave entitlement (days). */
export const LEAVE_ENTITLEMENT: Record<LeaveType, number> = { casual: 10, annual: 14, medical: 8 };
export const LEAVE_LABEL: Record<LeaveType, string> = { casual: 'Casual', annual: 'Annual', medical: 'Medical' };

/** Minutes after shift start before a punch-in counts as late. */
export const LATE_GRACE_MIN = 10;

export const EMPLOYEES: Employee[] = [
  {
    id: 'EP-1001', name: 'Sajid Ramzan', designation: 'Production Manager', department: 'Production', location: 'Hattar Plant',
    email: 'sajid.ramzan@ecopack.example', phone: '+92 300 0000101', age: 41, joined: '2011-04-04', basicSalary: 285000,
    offDay: 'Sunday', shiftStart: '09:00', shiftEnd: '17:00', punchIn: '08:48', leaveUsed: { casual: 4, annual: 9, medical: 1 },
    applications: [
      { id: 'LV-2301', type: 'annual', from: '2026-12-28', to: '2027-01-02', reason: 'Family visit to Karachi', status: 'pending', appliedOn: '2026-12-10' },
      { id: 'LV-2214', type: 'casual', from: '2026-11-14', to: '2026-11-14', reason: 'Personal errand', status: 'approved', appliedOn: '2026-11-11' },
    ],
  },
  {
    id: 'EP-1002', name: 'Rizwan', designation: 'Shift Supervisor — Preforms', department: 'Production', location: 'Hattar Plant',
    email: 'rizwan@ecopack.example', phone: '+92 300 0000102', age: 34, joined: '2016-08-15', basicSalary: 142000,
    offDay: 'Friday', shiftStart: '09:00', shiftEnd: '17:00', punchIn: '09:17', leaveUsed: { casual: 6, annual: 5, medical: 3 },
    applications: [
      { id: 'LV-2298', type: 'medical', from: '2026-12-08', to: '2026-12-09', reason: 'Fever — doctor’s note attached', status: 'approved', appliedOn: '2026-12-08' },
    ],
  },
  {
    id: 'EP-1003', name: 'Zahid', designation: 'Maintenance Engineer', department: 'Maintenance', location: 'Hattar Plant',
    email: 'zahid@ecopack.example', phone: '+92 300 0000103', age: 36, joined: '2014-01-20', basicSalary: 168000,
    offDay: 'Saturday', shiftStart: '09:00', shiftEnd: '17:00', punchIn: null, leaveUsed: { casual: 5, annual: 10, medical: 4 },
    applications: [
      { id: 'LV-2309', type: 'medical', from: '2026-12-16', to: '2026-12-18', reason: 'Back injury — rest advised', status: 'approved', appliedOn: '2026-12-16' },
    ],
  },
  {
    id: 'EP-1004', name: 'Imran', designation: 'Accounts Officer', department: 'Finance & Accounts', location: 'Islamabad Head Office',
    email: 'imran@ecopack.example', phone: '+92 300 0000104', age: 31, joined: '2018-09-03', basicSalary: 118000,
    offDay: 'Sunday', shiftStart: '09:00', shiftEnd: '17:30', punchIn: '09:22', leaveUsed: { casual: 7, annual: 6, medical: 1 },
    applications: [
      { id: 'LV-2311', type: 'casual', from: '2026-12-31', to: '2026-12-31', reason: 'Year-end personal work', status: 'pending', appliedOn: '2026-12-16' },
      { id: 'LV-2275', type: 'casual', from: '2026-11-03', to: '2026-11-03', reason: 'Bank appointment', status: 'rejected', appliedOn: '2026-11-02' },
    ],
  },
  {
    id: 'EP-1005', name: 'Arsalan Waheed', designation: 'QA Lab Analyst', department: 'Quality Assurance', location: 'Hattar Plant',
    email: 'arsalan.waheed@ecopack.example', phone: '+92 300 0000105', age: 29, joined: '2019-06-10', basicSalary: 96000,
    offDay: 'Sunday', shiftStart: '09:00', shiftEnd: '17:30', punchIn: '08:54', leaveUsed: { casual: 2, annual: 7, medical: 2 },
    applications: [
      { id: 'LV-2306', type: 'casual', from: '2026-12-22', to: '2026-12-23', reason: 'Brother’s wedding', status: 'pending', appliedOn: '2026-12-15' },
      { id: 'LV-2260', type: 'annual', from: '2026-10-19', to: '2026-10-23', reason: 'Annual vacation', status: 'approved', appliedOn: '2026-09-30' },
    ],
  },
];

/* ---------------- Helpers ---------------- */

const DAYS: Weekday[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const toMin = (hhmm: string) => {
  const [h = 0, m = 0] = hhmm.split(':').map(Number);
  return h * 60 + m;
};
const fromMin = (m: number) => `${String(Math.floor((((m % 1440) + 1440) % 1440) / 60)).padStart(2, '0')}:${String(((m % 60) + 60) % 60).padStart(2, '0')}`;
const weekdayOf = (d: Date): Weekday => DAYS[d.getDay()] ?? 'Sunday';
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Current wall-clock time in Pakistan, whatever time zone the server runs in. */
export function pkNow(): Date {
  return new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Karachi' }));
}

export function getEmployee(id: string): Employee | undefined {
  return EMPLOYEES.find((e) => e.id === id);
}

export const leaveDays = (a: Pick<LeaveApplication, 'from' | 'to'>) =>
  Math.round((Date.parse(a.to) - Date.parse(a.from)) / 86_400_000) + 1;

export function leaveBalance(e: Employee) {
  return (Object.keys(LEAVE_ENTITLEMENT) as LeaveType[]).map((type) => ({
    type,
    total: LEAVE_ENTITLEMENT[type],
    used: e.leaveUsed[type],
    left: Math.max(0, LEAVE_ENTITLEMENT[type] - e.leaveUsed[type]),
  }));
}

/** Completed years of service on a given date. */
export function serviceYears(e: Employee, on = pkNow()): number {
  const j = new Date(e.joined);
  let y = on.getFullYear() - j.getFullYear();
  if (on.getMonth() < j.getMonth() || (on.getMonth() === j.getMonth() && on.getDate() < j.getDate())) y -= 1;
  return Math.max(0, y);
}

/** Gratuity: one month's last basic salary for every completed year of service (30 days' wages per year). */
export function gratuity(e: Employee, on = pkNow()) {
  const years = serviceYears(e, on);
  return { years, amount: years * e.basicSalary };
}

export type DayStatus = 'present' | 'late' | 'on-leave' | 'off-day' | 'absent' | 'not-in';

function onApprovedLeave(e: Employee, day: string) {
  return e.applications.some((a) => a.status === 'approved' && a.from <= day && day <= a.to);
}

/** Today's attendance for an employee. */
export function todayStatus(e: Employee, now = pkNow()): DayStatus {
  const day = iso(now);
  if (weekdayOf(now) === e.offDay) return 'off-day';
  if (onApprovedLeave(e, day)) return 'on-leave';
  if (!e.punchIn) return now.getHours() * 60 + now.getMinutes() < toMin(e.shiftStart) ? 'not-in' : 'absent';
  return toMin(e.punchIn) > toMin(e.shiftStart) + LATE_GRACE_MIN ? 'late' : 'present';
}

export const STATUS_LABEL: Record<DayStatus, string> = {
  present: 'Present',
  late: 'Late',
  'on-leave': 'On leave',
  'off-day': 'Off day',
  absent: 'Absent',
  'not-in': 'Not in yet',
};

// Deterministic "random" numbers so the demo attendance is stable between page loads.
function seeded(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

export type AttendanceDay = { date: string; weekday: Weekday; status: DayStatus; punchIn: string | null; punchOut: string | null };

/** The last `days` days before today (newest first), generated from the employee's shift and leave. */
export function attendanceHistory(e: Employee, days = 10, now = pkNow()): AttendanceDay[] {
  const out: AttendanceDay[] = [];
  for (let i = 1; i <= days; i++) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const date = iso(d);
    const weekday = weekdayOf(d);
    const rnd = seeded(`${e.id}:${date}`);
    if (weekday === e.offDay) out.push({ date, weekday, status: 'off-day', punchIn: null, punchOut: null });
    else if (onApprovedLeave(e, date)) out.push({ date, weekday, status: 'on-leave', punchIn: null, punchOut: null });
    else {
      const inMin = toMin(e.shiftStart) - 15 + Math.floor(rnd() * 32); // 15 min early … 16 min late
      const outMin = toMin(e.shiftEnd) + Math.floor(rnd() * 40);
      out.push({
        date,
        weekday,
        status: inMin > toMin(e.shiftStart) + LATE_GRACE_MIN ? 'late' : 'present',
        punchIn: fromMin(inMin),
        punchOut: fromMin(outMin),
      });
    }
  }
  return out;
}

export const DEPARTMENTS = [...new Set(EMPLOYEES.map((e) => e.department))].sort();

export const pkr = (n: number) => `PKR ${n.toLocaleString('en-PK')}`;
export const formatDate = (isoDate: string) =>
  new Date(`${isoDate}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
