import { Icon, type IconName } from '@/components/Icon';
import type { DayStatus, LeaveStatus, LeaveType } from '@/content/admin/employees';
import { LEAVE_LABEL, STATUS_LABEL } from '@/content/admin/employees';

export function PageHeader({ title, intro, children }: { title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink md:text-3xl">{title}</h1>
        {intro ? <p className="mt-1.5 max-w-2xl text-muted">{intro}</p> : null}
      </div>
      {children}
    </div>
  );
}

export function Card({ title, icon, action, children, className = '' }: { title?: string; icon?: IconName; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={`min-w-0 rounded-3xl bg-white p-5 shadow-[0_10px_30px_-24px_rgb(10_28_20/0.4)] ring-1 ring-line transition duration-300 hover:shadow-[0_22px_44px_-28px_rgb(6_61_31/0.45)] md:p-6 ${className}`}>
      {title ? (
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="flex items-center gap-2.5 font-display text-lg font-bold text-ink">
            {icon ? (
              <span className="ad-pop grid size-8 place-items-center rounded-lg bg-brand-50 text-brand-600">
                <Icon name={icon} className="size-4.5" />
              </span>
            ) : null}
            {title}
          </h2>
          {action}
        </div>
      ) : null}
      {children}
    </section>
  );
}

const DAY_TONE: Record<DayStatus, string> = {
  present: 'bg-brand-50 text-brand-700 ring-brand-200',
  late: 'bg-amber-50 text-amber-700 ring-amber-200',
  'on-leave': 'bg-sky-50 text-sky-700 ring-sky-200',
  'off-day': 'bg-slate-100 text-slate-600 ring-slate-200',
  absent: 'bg-red-50 text-red-700 ring-red-200',
  'not-in': 'bg-slate-50 text-slate-500 ring-slate-200',
};

export function DayBadge({ status }: { status: DayStatus }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${DAY_TONE[status]}`}>{STATUS_LABEL[status]}</span>;
}

const LEAVE_TONE: Record<LeaveStatus, string> = {
  pending: 'bg-amber-50 text-amber-700 ring-amber-200',
  approved: 'bg-brand-50 text-brand-700 ring-brand-200',
  rejected: 'bg-red-50 text-red-700 ring-red-200',
};

export function LeaveStatusBadge({ status }: { status: LeaveStatus }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ring-1 ${LEAVE_TONE[status]}`}>{status}</span>;
}

const TYPE_TONE: Record<LeaveType, string> = { casual: 'bg-lime-400', annual: 'bg-brand-500', medical: 'bg-sky-500' };

export function LeaveTypeTag({ type }: { type: LeaveType }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-ink">
      <span className={`size-2 rounded-full ${TYPE_TONE[type]}`} aria-hidden="true" />
      {LEAVE_LABEL[type]}
    </span>
  );
}

export const leaveBarTone = TYPE_TONE;

export function Avatar({ name, size = 'md' }: { name: string; size?: 'md' | 'lg' }) {
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('');
  // Stable colour per person.
  const tones = ['bg-brand-500', 'bg-navy-900', 'bg-lime-500', 'bg-brand-700', 'bg-sky-600', 'bg-amber-600'];
  const tone = tones[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % tones.length];
  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-full font-display font-bold text-white ring-2 ring-white transition duration-300 group-hover:scale-110 ${tone} ${size === 'lg' ? 'size-20 text-2xl' : 'size-10 text-sm'}`}>
      {initials}
    </span>
  );
}
