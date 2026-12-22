'use client';

import { useSearchParams } from 'next/navigation';
import { useId, useMemo, useState } from 'react';
import { Icon, type IconName } from '@/components/Icon';
import { NavLink } from '@/components/ui/NavLink';
import type { L, Lang } from '@/content/i18n';
import { searchEntries, type SearchEntry, type SearchKind } from '@/lib/search/match';

const T = {
  label: { en: 'Search the website', ur: 'ویب سائٹ میں تلاش کریں' },
  placeholder: { en: 'e.g. annual report 2026, preforms, AGM notice', ur: 'مثلاً سالانہ رپورٹ، پریفارمز، سالانہ اجلاس' },
  submit: { en: 'Search', ur: 'تلاش' },
  hint: { en: 'Search pages, team members and investor documents (reports, notices and announcements).', ur: 'صفحات، ٹیم اور سرمایہ کاروں کی دستاویزات (رپورٹس، نوٹسز، اعلانات) میں تلاش کریں۔' },
  none: { en: 'No results. Try fewer or different words, or browse the sitemap.', ur: 'کوئی نتیجہ نہیں ملا۔ کم یا مختلف الفاظ آزمائیں، یا سائٹ میپ دیکھیں۔' },
  count: { en: 'results', ur: 'نتائج' },
  one: { en: 'result', ur: 'نتیجہ' },
  kind: {
    page: { en: 'Page', ur: 'صفحہ' },
    team: { en: 'Team', ur: 'ٹیم' },
    document: { en: 'Document', ur: 'دستاویز' },
  } satisfies Record<SearchKind, L>,
};

const KIND_ICON: Record<SearchKind, IconName> = { page: 'document', team: 'user', document: 'download' };

/** Client-side search over the prebuilt index; the query also works as ?q= so results can be linked. */
export function SiteSearch({ index, lang, sitemapHref }: { index: SearchEntry[]; lang: Lang; sitemapHref: string }) {
  const params = useSearchParams();
  const [query, setQuery] = useState(() => params.get('q') ?? '');
  const results = useMemo(() => searchEntries(index, query), [index, query]);
  const id = useId();
  const active = query.trim().length > 0;

  return (
    <div>
      <form
        role="search"
        action=""
        onSubmit={(e) => {
          e.preventDefault();
          const url = new URL(window.location.href);
          if (query.trim()) url.searchParams.set('q', query.trim());
          else url.searchParams.delete('q');
          window.history.replaceState(null, '', url);
        }}
        className="flex flex-col gap-3 sm:flex-row"
      >
        <label htmlFor={`${id}-q`} className="sr-only">
          {T.label[lang]}
        </label>
        <div className="relative flex-1">
          <Icon name="search" className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
          <input
            id={`${id}-q`}
            name="q"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={T.placeholder[lang]}
            autoComplete="off"
            aria-describedby={`${id}-hint`}
            aria-controls={`${id}-results`}
            className="h-14 w-full rounded-full border border-line bg-white ps-12 pe-5 text-base text-ink shadow-[0_10px_30px_-20px_rgb(10_28_20/0.35)] outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
          />
        </div>
        <button type="submit" className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-brand-600 px-7 font-semibold text-white transition hover:bg-brand-700">
          <Icon name="search" className="size-5" /> {T.submit[lang]}
        </button>
      </form>
      <p id={`${id}-hint`} className="mt-3 text-sm text-muted">
        {T.hint[lang]}
      </p>

      <div id={`${id}-results`} aria-live="polite" className="mt-8">
        {active ? (
          results.length ? (
            <>
              <p className="text-sm font-semibold text-muted">
                <span dir="ltr">{results.length}</span> {(results.length === 1 ? T.one : T.count)[lang]}
              </p>
              <ul className="mt-4 divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white">
                {results.map((r) => (
                  <li key={`${r.href}|${r.title}`}>
                    <NavLink href={r.href} lang={lang} className="group flex items-start gap-4 p-5 transition hover:bg-brand-50/60">
                      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                        <Icon name={KIND_ICON[r.kind]} className="size-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-ink group-hover:text-brand-700">{r.title}</span>
                        <span className="mt-0.5 block text-sm text-muted">
                          {T.kind[r.kind][lang]} · {r.detail}
                        </span>
                      </span>
                      <Icon name="arrow-right" className="mt-2.5 size-4 shrink-0 text-lime-500 transition group-hover:translate-x-0.5 rtl:rotate-180" />
                    </NavLink>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="rounded-3xl border border-dashed border-line bg-white p-6 text-body">
              {T.none[lang]}{' '}
              <NavLink href={sitemapHref} lang={lang} className="font-semibold text-brand-700 underline underline-offset-4">
                {lang === 'ur' ? 'سائٹ میپ' : 'Sitemap'}
              </NavLink>
            </p>
          )
        ) : null}
      </div>
    </div>
  );
}
