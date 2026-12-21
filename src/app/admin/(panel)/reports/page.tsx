import type { Metadata } from 'next';
import { ReportUploadForm } from '@/components/admin/ReportUploadForm';
import { Card, PageHeader } from '@/components/admin/ui';
import { Icon } from '@/components/Icon';
import { FINANCIAL_REPORTS } from '@/content/investors';
import { KIND_CODE, REPORT_KINDS, kindOfTitle, nextExpectedReport } from '@/lib/admin/reports';
import { verifySession } from '@/lib/admin/session';

export const metadata: Metadata = { title: 'Financial reports' };

export default async function ReportsAdminPage() {
  await verifySession();
  const next = nextExpectedReport();
  const newest = Number(FINANCIAL_REPORTS[0]?.year ?? next.fy);
  const years = [newest + 1, ...FINANCIAL_REPORTS.slice(0, 4).map((y) => Number(y.year))].filter((y, i, a) => a.indexOf(y) === i);
  const existing = FINANCIAL_REPORTS.flatMap((y) => y.docs.map((d) => d.title.en));
  const total = existing.length;

  return (
    <>
      <PageHeader title="Financial reports" intro="Publish quarterly, half-yearly and annual reports to the public Financial Reports page.">
        <span className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-800 ring-1 ring-amber-200">
          <Icon name="lock" className="size-4" /> Uploads coming soon
        </span>
      </PageHeader>

      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <Card title="Upload a report" icon="upload">
          <ReportUploadForm years={years} initial={next} existing={existing} />
        </Card>

        <div className="space-y-6">
          <Card title="Published so far" icon="chart">
            <p className="font-display text-3xl font-bold text-ink">{total}</p>
            <p className="text-sm text-muted">
              reports, FY {FINANCIAL_REPORTS.at(-1)?.year} – FY {newest}
            </p>
            <ul className="ad-stagger mt-5 space-y-3">
              {FINANCIAL_REPORTS.slice(0, 4).map((y) => {
                const have = new Set(y.docs.map((d) => kindOfTitle(d.title.en)));
                return (
                  <li key={y.year} className="flex items-center justify-between gap-3">
                    <span className="font-display font-bold text-ink">FY {y.year}</span>
                    <span className="flex gap-1.5">
                      {REPORT_KINDS.map((k) => (
                        <span
                          key={k}
                          title={have.has(k) ? 'Published' : 'Not yet published'}
                          className={`grid h-7 w-9 place-items-center rounded-lg text-xs font-bold ${have.has(k) ? 'bg-brand-500 text-white' : 'bg-surface text-muted ring-1 ring-line'}`}
                        >
                          {KIND_CODE[k]}
                        </span>
                      ))}
                    </span>
                  </li>
                );
              })}
            </ul>
          </Card>

          <Card title="How publishing will work" icon="document">
            <ol className="space-y-3 text-sm text-body">
              {[
                'Choose the financial year and report type — the dates and both titles fill in automatically.',
                'Attach the PDF exactly as filed with PSX/SECP.',
                'Publish: the report appears at the top of that year on the Financial Reports page, in English and Urdu.',
              ].map((s, i) => (
                <li key={s} className="flex gap-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-lime-400 font-display text-xs font-bold text-navy-900">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </div>
    </>
  );
}
