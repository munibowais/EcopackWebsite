import { Icon } from '@/components/Icon';
import { NavLink } from '@/components/ui/NavLink';
import { UI, type Lang } from '@/content/i18n';
import { ROUTES } from '@/content/routes';
import { NAVIGATION, SITE, SITE_UR, UTILITY_NAV } from '@/content/site';
import { DesktopNav } from './DesktopNav';
import { HeaderShell } from './HeaderShell';
import { LanguageSwitch } from './LanguageSwitch';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';

/** Header laid out like the original: top bar (language, CSR, Careers, phone), then logo and main menu. */
export function SiteHeader({ lang }: { lang: Lang }) {
  const home = lang === 'ur' ? '/ur' : '/';
  return (
    <HeaderShell>
      {/* Top bar */}
      <div className="bg-brand-500 text-xs text-white/90 min-[380px]:text-sm">
        <div className="container-page flex h-11 max-w-[90rem] items-center justify-between gap-4">
          <p className="hidden items-center gap-2 whitespace-nowrap md:flex lg:max-[1099px]:hidden">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime-400 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-lime-400" />
            </span>
            {lang === 'ur' ? SITE_UR.listing : SITE.listing}
          </p>
          <div className="flex flex-1 items-center justify-between gap-3 min-[380px]:gap-5 md:flex-none md:justify-end">
            <LanguageSwitch />
            <ul className="hidden items-center gap-5 lg:flex">
              {UTILITY_NAV.map((item) => (
                <li key={item.href}>
                  <NavLink href={item.href} lang={lang} className="transition-colors hover:text-lime-300">
                    {item.label[lang]}
                  </NavLink>
                </li>
              ))}
            </ul>
            <NavLink href={ROUTES.search} lang={lang} className="inline-flex items-center gap-1.5 transition-colors hover:text-lime-300">
              <Icon name="search" className="size-4 text-lime-400" />
              <span className="sr-only sm:not-sr-only">{lang === 'ur' ? 'تلاش' : 'Search'}</span>
            </NavLink>
            <a href={`tel:${SITE.contact.phoneHref}`} className="inline-flex items-center gap-1.5 whitespace-nowrap font-semibold text-white transition-colors hover:text-lime-300" dir="ltr">
              <Icon name="phone" className="size-4 text-lime-400 max-[379px]:hidden" /> {SITE.contact.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-line bg-white/95 backdrop-blur transition-shadow duration-300 supports-[backdrop-filter]:bg-white/85 group-data-[scrolled]/header:shadow-[0_10px_30px_-18px_rgb(10_28_20/0.35)]">
        <div className="container-page flex h-20 max-w-[90rem] items-center justify-between gap-3 transition-[height] min-[380px]:gap-6 duration-300 group-data-[scrolled]/header:h-[4.25rem]">
          <Logo className="logo-target" svgClassName="h-9 w-auto min-[380px]:h-11 md:h-12" homeHref={home} label={lang === 'ur' ? `${SITE_UR.legalName} — ${UI.home.ur}` : undefined} />
          <div className="flex items-center gap-2 min-[380px]:gap-3">
            <DesktopNav items={NAVIGATION} lang={lang} />
            {/* Plain link with hrefLang: the staff portal is English-only and has no /ur version. */}
            <span className="relative inline-flex shrink-0">
              <span aria-hidden="true" className="csr-ripple absolute inset-0 rounded-full bg-lime-400/35" />
              <a
                href="/admin/login"
                hrefLang="en"
                rel="nofollow"
                aria-label={lang === 'ur' ? 'اسٹاف لاگ اِن' : 'Staff login'}
                title={lang === 'ur' ? 'اسٹاف لاگ اِن' : 'Staff login'}
                className="group/login relative isolate inline-flex h-11 items-center gap-2 overflow-hidden rounded-full bg-gradient-to-br from-brand-800 to-[#03301a] ring-1 ring-lime-400/50 hover:ring-lime-400 px-3 text-sm min-[380px]:px-4 font-semibold sm:text-base text-white xl:max-[1460px]:px-3.5 shadow-lg shadow-brand-900/30 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-900/40 sm:px-5"
              >
                <span aria-hidden="true" className="csr-sheen pointer-events-none absolute inset-y-0 -start-1/3 -z-10 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                <Icon name="lock" className="login-lock size-[1.125rem] text-lime-300 sm:size-4" />
                <span className="xl:max-[1460px]:hidden">{lang === 'ur' ? 'لاگ اِن' : 'Login'}</span>
                <Icon
                  name="arrow-right"
                  className="hidden size-4 transition-transform duration-300 group-hover/login:translate-x-1 sm:block xl:max-[1460px]:hidden rtl:-scale-x-100 rtl:group-hover/login:-translate-x-1"
                />
              </a>
            </span>
            <MobileMenu items={NAVIGATION} utility={UTILITY_NAV} lang={lang} />
          </div>
        </div>
      </div>
    </HeaderShell>
  );
}
