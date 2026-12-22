import { Suspense } from 'react';
import corporateBanner from '@/assets/ecopack/banners/corporate.jpg';
import { InnerPage } from '@/components/inner/InnerPage';
import { SiteSearch } from '@/components/search/SiteSearch';
import type { Lang } from '@/content/i18n';
import { META } from '@/content/pages';
import { ROUTES } from '@/content/routes';
import { NAV_LABELS as N } from '@/content/site';
import { searchIndex } from '@/lib/search';

/** Site search page (SECP: "sitemap and search facility"). The index is built here at build time and searched in the browser. */
export function SearchView({ lang }: { lang: Lang }) {
  const path = ROUTES.search;
  return (
    <InnerPage
      lang={lang}
      path={path}
      title={META.search.title}
      description={META.search.description}
      banner={corporateBanner}
      trail={[{ name: N.home, path: ROUTES.home }, { name: META.search.title, path }].slice(1)}
      sidebar="corporate"
    >
      <Suspense fallback={null}>
        <SiteSearch index={searchIndex(lang)} lang={lang} sitemapHref={ROUTES.sitemapPage} />
      </Suspense>
    </InnerPage>
  );
}
