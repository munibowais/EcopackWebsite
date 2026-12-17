import type { L } from '@/content/i18n';
import { FINANCIAL_REPORTS } from '@/content/investors';

/**
 * How a financial report is identified on the public Financial Reports page: the financial year
 * (ends 30 June) and the report type. The title and period-end date follow from those two.
 */
export type ReportKind = 'q1' | 'h1' | 'q3' | 'fy';
export const REPORT_KINDS: ReportKind[] = ['q1', 'h1', 'q3', 'fy'];

const NAME: Record<ReportKind, L> = {
  q1: { en: 'First Quarter Report', ur: 'پہلی سہ ماہی رپورٹ' },
  h1: { en: 'Half Year Report', ur: 'ششماہی رپورٹ' },
  q3: { en: 'Third Quarter Report', ur: 'تیسری سہ ماہی رپورٹ' },
  fy: { en: 'Annual Report', ur: 'سالانہ رپورٹ' },
};
export const KIND_CODE: Record<ReportKind, string> = { q1: 'Q1', h1: 'H1', q3: 'Q3', fy: 'FY' };

const MONTH: Record<ReportKind, { day: number; en: string; ur: string; prevYear: boolean }> = {
  q1: { day: 30, en: 'September', ur: 'ستمبر', prevYear: true },
  h1: { day: 31, en: 'December', ur: 'دسمبر', prevYear: true },
  q3: { day: 31, en: 'March', ur: 'مارچ', prevYear: false },
  fy: { day: 30, en: 'June', ur: 'جون', prevYear: false },
};

/** Title (both languages) exactly as the public page lists it, e.g. "Half Year Report - 31 December 2026". */
export function reportTitle(fy: number, kind: ReportKind): L & { periodEnd: string } {
  const m = MONTH[kind];
  const y = m.prevYear ? fy - 1 : fy;
  return {
    en: `${NAME[kind].en} - ${m.day} ${m.en} ${y}`,
    ur: `${NAME[kind].ur} — ${m.day} ${m.ur} ${y}`,
    periodEnd: `${m.day} ${m.en} ${y}`,
  };
}

export function kindOfTitle(en: string): ReportKind {
  const t = en.toLowerCase();
  if (t.startsWith('annual')) return 'fy';
  if (t.startsWith('half')) return 'h1';
  if (t.startsWith('third')) return 'q3';
  return 'q1';
}

/** The report that would come next after the newest one published. */
export function nextExpectedReport(): { fy: number; kind: ReportKind } {
  const latest = FINANCIAL_REPORTS[0];
  if (!latest) return { fy: new Date().getFullYear() + 1, kind: 'q1' };
  const fy = Number(latest.year);
  const have = new Set(latest.docs.map((d) => kindOfTitle(d.title.en)));
  const missing = REPORT_KINDS.find((k) => !have.has(k));
  return missing ? { fy, kind: missing } : { fy: fy + 1, kind: 'q1' };
}
