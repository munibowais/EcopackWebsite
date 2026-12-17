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
    id: 'EP-1001', name: 'Ayesha Khan', designation: 'Production Manager', department: 'Production', location: 'Hattar Plant',
    email: 'ayesha.khan@ecopack.example', phone: '+92 300 0000101', age: 41, joined: '2011-04-04', basicSalary: 285000,
    offDay: 'Sunday', shiftStart: '08:00', shiftEnd: '17:00', punchIn: '07:48', leaveUsed: { casual: 4, annual: 9, medical: 1 },
    applications: [
      { id: 'LV-2301', type: 'annual', from: '2026-12-28', to: '2027-01-02', reason: 'Family visit to Karachi', status: 'pending', appliedOn: '2026-12-10' },
      { id: 'LV-2214', type: 'casual', from: '2026-11-14', to: '2026-11-14', reason: 'Personal errand', status: 'approved', appliedOn: '2026-11-11' },
    ],
  },
  {
    id: 'EP-1002', name: 'Bilal Ahmed', designation: 'Shift Supervisor — Preforms', department: 'Production', location: 'Hattar Plant',
    email: 'bilal.ahmed@ecopack.example', phone: '+92 300 0000102', age: 34, joined: '2016-08-15', basicSalary: 142000,
    offDay: 'Friday', shiftStart: '08:00', shiftEnd: '17:00', punchIn: '08:17', leaveUsed: { casual: 6, annual: 5, medical: 3 },
    applications: [
      { id: 'LV-2298', type: 'medical', from: '2026-12-08', to: '2026-12-09', reason: 'Fever — doctor’s note attached', status: 'approved', appliedOn: '2026-12-08' },
    ],
  },
  {
    id: 'EP-1003', name: 'Usman Tariq', designation: 'Machine Operator — Blow Moulding', department: 'Production', location: 'Hattar Plant',
    email: 'usman.tariq@ecopack.example', phone: '+92 300 0000103', age: 27, joined: '2021-02-01', basicSalary: 68000,
    offDay: 'Tuesday', shiftStart: '08:00', shiftEnd: '17:00', punchIn: '07:56', leaveUsed: { casual: 3, annual: 4, medical: 0 },
    applications: [
      { id: 'LV-2306', type: 'casual', from: '2026-12-22', to: '2026-12-23', reason: 'Brother’s wedding', status: 'pending', appliedOn: '2026-12-15' },
    ],
  },
  {
    id: 'EP-1004', name: 'Sana Malik', designation: 'QA Lab Analyst', department: 'Quality Assurance', location: 'Hattar Plant',
    email: 'sana.malik@ecopack.example', phone: '+92 300 0000104', age: 29, joined: '2019-06-10', basicSalary: 96000,
    offDay: 'Sunday', shiftStart: '08:30', shiftEnd: '17:30', punchIn: '08:24', leaveUsed: { casual: 2, annual: 7, medical: 2 },
    applications: [
      { id: 'LV-2260', type: 'annual', from: '2026-10-19', to: '2026-10-23', reason: 'Annual vacation', status: 'approved', appliedOn: '2026-09-30' },
    ],
  },
  {
    id: 'EP-1005', name: 'Hamza Qureshi', designation: 'Maintenance Engineer', department: 'Maintenance', location: 'Hattar Plant',
    email: 'hamza.qureshi@ecopack.example', phone: '+92 300 0000105', age: 36, joined: '2014-01-20', basicSalary: 168000,
    offDay: 'Saturday', shiftStart: '08:00', shiftEnd: '17:00', punchIn: null, leaveUsed: { casual: 5, annual: 10, medical: 4 },
    applications: [
      { id: 'LV-2309', type: 'medical', from: '2026-12-16', to: '2026-12-18', reason: 'Back injury — rest advised', status: 'approved', appliedOn: '2026-12-16' },
    ],
  },
  {
    id: 'EP-1006', name: 'Fatima Zahra', designation: 'Accounts Officer', department: 'Finance & Accounts', location: 'Islamabad Head Office',
    email: 'fatima.zahra@ecopack.example', phone: '+92 300 0000106', age: 31, joined: '2018-09-03', basicSalary: 118000,
    offDay: 'Sunday', shiftStart: '09:00', shiftEnd: '17:30', punchIn: '08:55', leaveUsed: { casual: 7, annual: 6, medical: 1 },
    applications: [
      { id: 'LV-2311', type: 'casual', from: '2026-12-31', to: '2026-12-31', reason: 'Year-end personal work', status: 'pending', appliedOn: '2026-12-16' },
      { id: 'LV-2190', type: 'annual', from: '2026-08-10', to: '2026-08-14', reason: 'Trip to Hunza', status: 'approved', appliedOn: '2026-07-20' },
    ],
  },
  {
    id: 'EP-1007', name: 'Imran Shah', designation: 'Finance Manager', department: 'Finance & Accounts', location: 'Islamabad Head Office',
    email: 'imran.shah@ecopack.example', phone: '+92 300 0000107', age: 45, joined: '2009-11-16', basicSalary: 340000,
    offDay: 'Sunday', shiftStart: '09:00', shiftEnd: '17:30', punchIn: '09:22', leaveUsed: { casual: 3, annual: 12, medical: 0 },
    applications: [
      { id: 'LV-2275', type: 'casual', from: '2026-11-03', to: '2026-11-03', reason: 'Bank appointment', status: 'rejected', appliedOn: '2026-11-02' },
    ],
  },
  {
    id: 'EP-1008', name: 'Nadia Hussain', designation: 'HR Executive', department: 'Human Resources & Admin', location: 'Hattar Plant',
    email: 'nadia.hussain@ecopack.example', phone: '+92 300 0000108', age: 33, joined: '2017-03-27', basicSalary: 104000,
    offDay: 'Sunday', shiftStart: '08:30', shiftEnd: '17:30', punchIn: '08:29', leaveUsed: { casual: 4, annual: 8, medical: 5 },
    applications: [
      { id: 'LV-2303', type: 'annual', from: '2027-01-05', to: '2027-01-09', reason: 'Umrah', status: 'pending', appliedOn: '2026-12-12' },
    ],
  },
  {
    id: 'EP-1009', name: 'Kamran Akhtar', designation: 'Sales Manager — North', department: 'Sales & Marketing', location: 'Islamabad Head Office',
    email: 'kamran.akhtar@ecopack.example', phone: '+92 300 0000109', age: 39, joined: '2013-07-01', basicSalary: 255000,
    offDay: 'Sunday', shiftStart: '09:00', shiftEnd: '17:30', punchIn: '09:04', leaveUsed: { casual: 8, annual: 11, medical: 2 },
    applications: [],
  },
  {
    id: 'EP-1010', name: 'Zainab Raza', designation: 'Key Account Executive', department: 'Sales & Marketing', location: 'Lahore Sales Office',
    email: 'zainab.raza@ecopack.example', phone: '+92 300 0000110', age: 28, joined: '2022-01-10', basicSalary: 92000,
    offDay: 'Sunday', shiftStart: '09:30', shiftEnd: '18:00', punchIn: '09:51', leaveUsed: { casual: 5, annual: 3, medical: 1 },
    applications: [
      { id: 'LV-2310', type: 'casual', from: '2026-12-19', to: '2026-12-19', reason: 'Child’s school event', status: 'pending', appliedOn: '2026-12-16' },
    ],
  },
  {
    id: 'EP-1011', name: 'Faisal Iqbal', designation: 'Supply Chain Officer', department: 'Supply Chain', location: 'Hattar Plant',
    email: 'faisal.iqbal@ecopack.example', phone: '+92 300 0000111', age: 32, joined: '2018-04-23', basicSalary: 110000,
    offDay: 'Friday', shiftStart: '08:00', shiftEnd: '17:00', punchIn: '07:59', leaveUsed: { casual: 2, annual: 6, medical: 0 },
    applications: [
      { id: 'LV-2241', type: 'annual', from: '2026-09-21', to: '2026-09-25', reason: 'Family event in Peshawar', status: 'approved', appliedOn: '2026-09-05' },
    ],
  },
  {
    id: 'EP-1012', name: 'Maria Siddiqui', designation: 'Corporate Office Coordinator', department: 'Human Resources & Admin', location: 'Karachi Corporate Office',
    email: 'maria.siddiqui@ecopack.example', phone: '+92 300 0000112', age: 26, joined: '2023-05-15', basicSalary: 78000,
    offDay: 'Sunday', shiftStart: '09:00', shiftEnd: '17:30', punchIn: '08:58', leaveUsed: { casual: 1, annual: 2, medical: 3 },
    applications: [
      { id: 'LV-2287', type: 'medical', from: '2026-11-24', to: '2026-11-26', reason: 'Dental surgery', status: 'approved', appliedOn: '2026-11-23' },
    ],
  },
  {
    id: 'EP-1013', name: 'Adnan Javed', designation: 'Electrical Technician', department: 'Maintenance', location: 'Hattar Plant',
    email: 'adnan.javed@ecopack.example', phone: '+92 300 0000113', age: 30, joined: '2020-10-05', basicSalary: 74000,
    offDay: 'Wednesday', shiftStart: '20:00', shiftEnd: '05:00', punchIn: null, leaveUsed: { casual: 6, annual: 9, medical: 2 },
    applications: [],
  },
  {
    id: 'EP-1014', name: 'Hira Aslam', designation: 'IT Support Officer', department: 'IT', location: 'Islamabad Head Office',
    email: 'hira.aslam@ecopack.example', phone: '+92 300 0000114', age: 27, joined: '2022-08-01', basicSalary: 88000,
    offDay: 'Sunday', shiftStart: '09:00', shiftEnd: '17:30', punchIn: '09:12', leaveUsed: { casual: 3, annual: 5, medical: 1 },
    applications: [
      { id: 'LV-2305', type: 'casual', from: '2026-12-26', to: '2026-12-26', reason: 'Travel to hometown', status: 'pending', appliedOn: '2026-12-14' },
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
