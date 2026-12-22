/**
 * Site search index (SECP asks listed companies' websites for a "sitemap and search facility").
 * Built at build time from the same content the pages render, so it never drifts from the site:
 * every page and homepage section, the management team, and every investor document (reports,
 * notices, announcements, AGM and briefing-session files).
 */
import { TEAM } from '@/content/ecopack';
import { type L, type Lang } from '@/content/i18n';
import { AGM_DOCS, ANNOUNCEMENTS, CBS_DOCS, FINANCIAL_REPORTS, NOTICES } from '@/content/investors';
import { INVESTOR, META } from '@/content/pages';
import { DOCS, ROUTES, teamPath } from '@/content/routes';
import { NAVIGATION, NAV_LABELS as N } from '@/content/site';

import type { SearchEntry, SearchKind } from './match';

export type { SearchEntry, SearchKind } from './match';

type Raw = { title: L; detail: L; href: string; kind: SearchKind };

const PAGE_META: [string, { title: L; description: L }][] = [
  [ROUTES.home, META.home],
  [ROUTES.companyProfile, META.companyProfile],
  [ROUTES.visionMission, META.visionMission],
  [ROUTES.governance, META.governance],
  [ROUTES.directors, META.directors],
  [ROUTES.investorRelations, META.investors],
  [ROUTES.financialReports, META.financialReports],
  [ROUTES.creditRating, META.credit],
  [ROUTES.petBottles, META.bottles],
  [ROUTES.petPreforms, META.preforms],
  [ROUTES.largePack, META.largePack],
  [ROUTES.qualityAssurance, META.quality],
  [ROUTES.memberships, META.memberships],
  [ROUTES.sitemapPage, META.sitemap],
];

function rawEntries(): Raw[] {
  const out: Raw[] = PAGE_META.map(([href, m]) => ({ title: m.title, detail: m.description, href, kind: 'page' }));

  // Menu items not covered above (homepage sections such as CSR, Careers, Contact), described by their menu group.
  for (const g of NAVIGATION) {
    for (const c of g.children ?? []) out.push({ title: c.label, detail: g.label, href: c.href, kind: 'page' });
  }

  for (const m of TEAM) out.push({ title: m.name, detail: m.role, href: teamPath(m.slug), kind: 'team' });

  const docs = (detail: L, list: { title: L; href: string }[]) => list.forEach((d) => out.push({ title: d.title, detail, href: d.href, kind: 'document' }));
  for (const y of FINANCIAL_REPORTS) docs(N.reports, y.docs);
  for (const n of NOTICES) docs(n.title, n.docs);
  for (const y of ANNOUNCEMENTS) {
    for (const a of y.items) {
      out.push({ title: a.title, detail: { en: `Announcement · ${a.date}`, ur: `اعلان · ${a.date}` }, href: a.href ?? `${ROUTES.investorRelations}#announcements`, kind: a.href ? 'document' : 'page' });
    }
  }
  docs(INVESTOR.tabs.agm, AGM_DOCS);
  docs(INVESTOR.tabs.cbs, CBS_DOCS);
  docs(N.financials, [
    { title: N.glance, href: DOCS.sixYearGlance },
    { title: INVESTOR.quick.unclaimed, href: DOCS.unclaimedDividend },
    { title: { en: 'Code of Conduct', ur: 'ضابطۂ اخلاق' }, href: DOCS.codeOfConductUpdated },
  ]);
  return out;
}

/** The index for one language, without duplicates (same link and title). */
export function searchIndex(lang: Lang): SearchEntry[] {
  const seen = new Set<string>();
  const list: SearchEntry[] = [];
  for (const r of rawEntries()) {
    const e = { title: r.title[lang], detail: r.detail[lang], href: r.href, kind: r.kind };
    const key = `${e.href}|${e.title}`;
    if (seen.has(key)) continue;
    seen.add(key);
    list.push(e);
  }
  return list;
}
