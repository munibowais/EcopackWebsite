'use client';

import { useState } from 'react';
import { Icon } from '@/components/Icon';
import { KIND_CODE, REPORT_KINDS, reportTitle, type ReportKind } from '@/lib/admin/reports';

const KIND_NAME: Record<ReportKind, string> = { q1: 'First quarter', h1: 'Half year', q3: 'Third quarter', fy: 'Annual' };
const select =
  'w-full rounded-xl border border-line bg-white px-4 py-3 text-ink outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15';

/**
 * Upload form for a new financial report. Choosing the year and type fills in the period end and
 * both titles the way the public page shows them. Uploading itself is switched off for now:
 * the file field and the submit button are disabled and nothing is sent.
 */
export function ReportUploadForm({ years, initial, existing }: { years: number[]; initial: { fy: number; kind: ReportKind }; existing: string[] }) {
  const [fy, setFy] = useState(initial.fy);
  const [kind, setKind] = useState<ReportKind>(initial.kind);
  const t = reportTitle(fy, kind);
  const duplicate = existing.includes(t.en);

  return (
    <form className="space-y-6" onSubmit={(e) => e.preventDefault()} aria-describedby="upload-disabled-note">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fy" className="mb-1.5 block text-sm font-semibold text-ink">
            Financial year
          </label>
          <select id="fy" className={select} value={fy} onChange={(e) => setFy(Number(e.target.value))}>
            {years.map((y) => (
              <option key={y} value={y}>
                FY {y} (July {y - 1} – June {y})
              </option>
            ))}
          </select>
        </div>
        <fieldset>
          <legend className="mb-1.5 block text-sm font-semibold text-ink">Report type</legend>
          <div className="grid grid-cols-4 gap-2">
            {REPORT_KINDS.map((k) => (
              <label
                key={k}
                className="cursor-pointer rounded-xl border border-line bg-white px-2 py-2.5 text-center text-sm font-semibold text-body transition has-[:checked]:border-navy-900 has-[:checked]:bg-navy-900 has-[:checked]:text-lime-300"
                title={KIND_NAME[k]}
              >
                <input type="radio" name="kind" value={k} checked={kind === k} onChange={() => setKind(k)} className="sr-only" />
                {KIND_CODE[k]}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      {/* What will appear on the public page */}
      <div key={t.en} className="ad-swap rounded-2xl bg-surface p-5 ring-1 ring-line">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted">Will be listed as</p>
        <dl className="mt-3 grid gap-3 sm:grid-cols-[9rem_1fr]">
          <dt className="text-sm text-muted">Period ends</dt>
          <dd className="font-semibold text-ink">{t.periodEnd}</dd>
          <dt className="text-sm text-muted">English title</dt>
          <dd className="font-semibold text-ink">{t.en}</dd>
          <dt className="text-sm text-muted">Urdu title</dt>
          <dd className="font-urdu text-lg text-ink" lang="ur" dir="rtl">
            {t.ur}
          </dd>
        </dl>
        {duplicate ? (
          <p className="mt-4 flex items-center gap-2 rounded-xl bg-amber-50 px-3 py-2 text-sm font-medium text-amber-800 ring-1 ring-amber-200">
            <Icon name="document" className="size-4" /> This report is already published. A new upload would replace it.
          </p>
        ) : null}
      </div>

      <div>
        <p className="mb-1.5 text-sm font-semibold text-ink">PDF file</p>
        <label className="flex cursor-not-allowed flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-line bg-white px-6 py-10 text-center opacity-70">
          <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-600">
            <Icon name="upload" className="size-6" />
          </span>
          <span className="font-semibold text-ink">Drop the PDF here or choose a file</span>
          <span className="text-sm text-muted">PDF only · up to 25 MB</span>
          <input type="file" accept="application/pdf" disabled className="sr-only" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-6 py-3 font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40">
          <Icon name="upload" className="size-5" /> Publish report
        </button>
        <p id="upload-disabled-note" className="flex items-center gap-2 text-sm text-muted">
          <Icon name="lock" className="size-4" /> Uploading is not switched on yet.
        </p>
      </div>
    </form>
  );
}
