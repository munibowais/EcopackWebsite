'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { addEmployeeAction, type AddEmployeeState, type EmployeeField } from '@/app/admin/(panel)/employees/actions';
import { Icon, type IconName } from '@/components/Icon';

const input =
  'w-full rounded-xl border border-line bg-white px-4 py-3 text-ink outline-none transition duration-200 placeholder:text-muted/70 hover:border-brand-300 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15 aria-[invalid=true]:border-red-400 aria-[invalid=true]:bg-red-50/40';

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export function AddEmployeeForm({ departments, locations, today }: { departments: string[]; locations: string[]; today: string }) {
  const [state, action, pending] = useActionState<AddEmployeeState, FormData>(addEmployeeAction, {});
  const v = state.values ?? {};
  const errorCount = Object.keys(state.errors ?? {}).length;

  const f = (name: EmployeeField) => ({ name, error: state.errors?.[name], value: v[name] });

  return (
    <form action={action} noValidate className="space-y-6">
      {errorCount || state.formError ? (
        <p key={`alert-${state.attempt}`} role="alert" className="ad-shake flex items-center gap-2 rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 ring-1 ring-red-200">
          <Icon name="close" className="size-4 shrink-0" />
          {state.formError ?? `Please fix ${errorCount === 1 ? 'the highlighted field' : `the ${errorCount} highlighted fields`} below.`}
        </p>
      ) : null}

      {/* key: after a failed save the fields re-mount with what was typed (React resets forms after an action). */}
      <div key={state.attempt ?? 0} className="ad-stagger space-y-6">
        <Section icon="user" title="Personal details" intro="Who the employee is and how to reach them.">
          <FieldShell {...f('name')} label="Full name" wide>
            {(p) => <input {...p} autoComplete="off" autoFocus placeholder="e.g. Ahmed Khan" className={input} />}
          </FieldShell>
          <FieldShell {...f('email')} label="Email">
            {(p) => <input {...p} type="email" autoComplete="off" placeholder="name@ecopack.com.pk" className={input} />}
          </FieldShell>
          <FieldShell {...f('phone')} label="Phone">
            {(p) => <input {...p} type="tel" dir="ltr" autoComplete="off" placeholder="+92 300 1234567" className={input} />}
          </FieldShell>
          <FieldShell {...f('age')} label="Age">
            {(p) => <input {...p} type="number" inputMode="numeric" min={18} max={70} placeholder="30" className={input} />}
          </FieldShell>
        </Section>

        <Section icon="briefcase" title="Job" intro="Role, team and pay. Gratuity is worked out from the basic salary.">
          <FieldShell {...f('designation')} label="Job title">
            {(p) => <input {...p} autoComplete="off" placeholder="e.g. Projects Officer" className={input} />}
          </FieldShell>
          <FieldShell {...f('department')} label="Department" hint="Pick one or type a new department.">
            {(p) => (
              <>
                <input {...p} list="departments" autoComplete="off" placeholder="e.g. Projects" className={input} />
                <datalist id="departments">
                  {departments.map((d) => (
                    <option key={d} value={d} />
                  ))}
                </datalist>
              </>
            )}
          </FieldShell>
          <FieldShell {...f('location')} label="Work location">
            {(p) => (
              <>
                <input {...p} list="locations" autoComplete="off" defaultValue={p.defaultValue ?? locations[0]} className={input} />
                <datalist id="locations">
                  {locations.map((l) => (
                    <option key={l} value={l} />
                  ))}
                </datalist>
              </>
            )}
          </FieldShell>
          <FieldShell {...f('joined')} label="Joining date">
            {(p) => <input {...p} type="date" max={today} defaultValue={p.defaultValue ?? today} className={input} />}
          </FieldShell>
          <FieldShell {...f('basicSalary')} label="Monthly basic salary (PKR)" wide>
            {(p) => <input {...p} type="number" inputMode="numeric" min={1000} step={500} placeholder="e.g. 85000" className={input} />}
          </FieldShell>
        </Section>

        <Section icon="clock" title="Schedule" intro="Used for today’s attendance and the late mark (10 minutes’ grace).">
          <FieldShell {...f('offDay')} label="Weekly off day" wide>
            {(p) => (
              <select {...p} defaultValue={p.defaultValue ?? 'Sunday'} className={`${input} cursor-pointer`}>
                {WEEKDAYS.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            )}
          </FieldShell>
          <FieldShell {...f('shiftStart')} label="Shift starts">
            {(p) => <input {...p} type="time" defaultValue={p.defaultValue ?? '09:00'} className={input} />}
          </FieldShell>
          <FieldShell {...f('shiftEnd')} label="Shift ends">
            {(p) => <input {...p} type="time" defaultValue={p.defaultValue ?? '17:00'} className={input} />}
          </FieldShell>
        </Section>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3">
        <Link href="/admin/employees" className="rounded-full px-5 py-3 font-semibold text-muted transition hover:bg-surface hover:text-ink">
          Cancel
        </Link>
        <button
          type="submit"
          disabled={pending}
          className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-brand-500 px-6 py-3 font-semibold text-white shadow-lg shadow-brand-900/15 transition duration-300 hover:scale-[1.02] hover:bg-brand-600 hover:shadow-xl active:scale-[0.98] disabled:cursor-wait disabled:opacity-80"
        >
          <span aria-hidden="true" className="csr-sheen pointer-events-none absolute inset-y-0 -start-1/4 w-1/5 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
          {pending ? (
            <span aria-hidden="true" className="size-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
          ) : (
            <Icon name="plus" className="size-5 transition duration-300 group-hover:rotate-90" />
          )}
          {pending ? 'Saving…' : 'Add employee'}
        </button>
      </div>
    </form>
  );
}

type FieldProps = { id: string; name: string; 'aria-invalid'?: true; 'aria-describedby'?: string; defaultValue?: string };
type FieldOwnProps = { name: EmployeeField; label: string; hint?: string; wide?: boolean; error?: string; value?: string; children: (p: FieldProps) => React.ReactNode };

/** Label, hint and error message wired to the control. */
function FieldShell({ name, label, hint, wide, error, value, children }: FieldOwnProps) {
  const describedBy = [hint && !error ? `${name}-hint` : '', error ? `${name}-error` : ''].filter(Boolean).join(' ') || undefined;
  return (
    <div className={wide ? 'sm:col-span-2' : ''}>
      <label htmlFor={name} className="mb-1.5 block text-sm font-semibold text-ink">
        {label}
      </label>
      {children({ id: name, name, 'aria-invalid': error ? true : undefined, 'aria-describedby': describedBy, defaultValue: value })}
      {hint && !error ? (
        <p id={`${name}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${name}-error`} className="ad-swap mt-1.5 flex items-center gap-1.5 text-sm font-medium text-red-700">
          <Icon name="close" className="size-3.5 shrink-0" /> {error}
        </p>
      ) : null}
    </div>
  );
}

function Section({ icon, title, intro, children }: { icon: IconName; title: string; intro: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-3xl bg-white p-5 shadow-[0_10px_30px_-24px_rgb(10_28_20/0.4)] ring-1 ring-line md:p-6">
      <legend className="sr-only">{title}</legend>
      <div className="mb-5 flex items-start gap-3">
        <span className="ad-pop grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
          <Icon name={icon} className="size-5" />
        </span>
        <div>
          <p aria-hidden="true" className="font-display text-lg font-bold text-ink">
            {title}
          </p>
          <p className="text-sm text-muted">{intro}</p>
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}
