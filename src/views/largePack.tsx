import Image, { type StaticImageData } from 'next/image';
import logoCanolive from '@/assets/ecopack/clients/canolive.png';
import logoSparkletts from '@/assets/ecopack/clients/murree-sparkletts.webp';
import logoShama from '@/assets/ecopack/clients/shama.png';
import large from '@/assets/ecopack/products/large-bottles.jpg';
import { Icon } from '@/components/Icon';
import { InnerPage } from '@/components/inner/InnerPage';
import { SilentVideo } from '@/components/inner/SilentVideo';
import { ButtonLink } from '@/components/ui/Button';
import { localize, type L, type Lang } from '@/content/i18n';
import {
  LP_CLOSING,
  LP_INTRO,
  LP_MEDIA,
  LP_OIL,
  LP_PARTS,
  LP_START,
  LP_STATS,
  LP_TIMELINE,
  LP_WATER,
  type Brand,
} from '@/content/largePack';
import { META } from '@/content/pages';
import { ROUTES } from '@/content/routes';
import { NAV_LABELS as N } from '@/content/site';

const LOGOS: Record<NonNullable<Brand['logo']>, StaticImageData> = { canolive: logoCanolive, shama: logoShama, sparkletts: logoSparkletts };
const t = (lang: Lang, en: string, ur: string) => (lang === 'ur' ? ur : en);

/* ---------- The large-pack family, drawn as simple silhouettes ---------- */

/** One bottle, drawn in a 60 x 100 box with its base on y = 100. */
function Bottle({ id, kind, x, base, scale, fill, label, sub }: { id: string; kind: 'oil' | 'water'; x: number; base: number; scale: number; fill: string; label: string; sub: string }) {
  const body =
    kind === 'oil'
      ? 'M14 22 Q30 14 46 22 L52 34 L52 94 Q52 100 46 100 L14 100 Q8 100 8 94 L8 34 Z'
      : 'M10 26 Q30 16 50 26 L52 32 L52 94 Q52 100 46 100 L14 100 Q8 100 8 94 L8 32 Z';
  return (
    <g>
      <g transform={`translate(${x} ${base - 100 * scale}) scale(${scale})`}>
        <clipPath id={id}>
          <path d={body} />
        </clipPath>
        {/* Handle */}
        {kind === 'oil' ? (
          <path d="M44 21 C60 20 62 44 52 50" fill="none" stroke="var(--color-lime-400)" strokeWidth="4.5" strokeLinecap="round" />
        ) : (
          <path d="M17 11 Q30 -7 43 11" fill="none" stroke="var(--color-lime-400)" strokeWidth="4" strokeLinecap="round" />
        )}
        {/* Neck and cap */}
        <rect x={kind === 'oil' ? 24 : 25} y={kind === 'oil' ? 8 : 12} width={kind === 'oil' ? 12 : 10} height="8" fill="#ffffff" fillOpacity=".55" />
        <rect x={kind === 'oil' ? 22 : 23} y={kind === 'oil' ? 1 : 5} width={kind === 'oil' ? 16 : 14} height="8" rx="2" fill="var(--color-brand-500)" />
        {/* Body with the liquid inside */}
        <path d={body} fill="#ffffff" fillOpacity=".12" />
        <g clipPath={`url(#${id})`}>
          <rect className="lp-fill" x="0" y={kind === 'oil' ? 40 : 34} width="60" height="70" fill={fill} />
          <rect x="13" y="30" width="5" height="62" rx="2.5" fill="#ffffff" fillOpacity=".35" />
          {kind === 'water' ? (
            <g stroke="#ffffff" strokeOpacity=".35" strokeWidth="1.2">
              <line x1="8" y1="52" x2="52" y2="52" />
              <line x1="8" y1="72" x2="52" y2="72" />
            </g>
          ) : null}
        </g>
        <path d={body} fill="none" stroke="#ffffff" strokeOpacity=".85" strokeWidth={1.6 / scale} />
      </g>
      <text x={x + 30 * scale} y={base + 26} textAnchor="middle" className="fill-white font-display text-[20px] font-bold">
        {label}
      </text>
      <text x={x + 30 * scale} y={base + 44} textAnchor="middle" className="fill-white/65 text-[11px] font-semibold">
        {sub}
      </text>
    </g>
  );
}

function FamilyLineup({ lang }: { lang: Lang }) {
  // Heights follow the cube root of the volume, so the bottles look in proportion to each other.
  const base = 212;
  const oil = '#e9b52b';
  const water = '#7cc7ee';
  return (
    <figure className="reveal-zoom relative overflow-hidden rounded-3xl bg-navy-900 p-6 md:p-8">
      <div aria-hidden="true" className="absolute -start-20 -top-24 size-72 rounded-full bg-brand-500/25 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-24 -end-10 size-64 rounded-full bg-lime-400/15 blur-3xl" />
      <svg viewBox="0 0 400 262" className="relative mx-auto block h-auto w-full max-w-lg" role="img" aria-label={t(lang, '3 litre and 6 litre edible oil bottles beside a 12 litre water bottle, each with its cap and handle', '3 اور 6 لیٹر کی تیل کی بوتلیں اور 12 لیٹر کی پانی کی بوتل، ہر ایک اپنے ڈھکن اور ہینڈل کے ساتھ')} style={{ direction: 'ltr' }}>
        <line x1="12" y1={base + 0.5} x2="388" y2={base + 0.5} stroke="#ffffff" strokeOpacity=".2" />
        <Bottle id="lp-b3" kind="oil" x={22} base={base} scale={1.26} fill={oil} label="3 L" sub={t(lang, 'EDIBLE OIL', 'خوردنی تیل')} />
        <Bottle id="lp-b6" kind="oil" x={128} base={base} scale={1.59} fill={oil} label="6 L" sub={t(lang, 'EDIBLE OIL', 'خوردنی تیل')} />
        <Bottle id="lp-b12" kind="water" x={254} base={base} scale={2.0} fill={water} label="12 L" sub={t(lang, 'DRINKING WATER', 'پینے کا پانی')} />
      </svg>
      <figcaption className="relative mt-4 text-center text-sm text-white/70">
        {t(lang, 'Our large-pack family: every bottle leaves Hattar with its own EcoPack cap and handle.', 'ہماری بڑی بوتلوں کا خاندان: ہر بوتل اپنے ایکوپیک ڈھکن اور ہینڈل کے ساتھ ہتار سے روانہ ہوتی ہے۔')}
      </figcaption>
    </figure>
  );
}

/* ---------- Building blocks ---------- */

function SectionTitle({ id, kicker, children }: { id: string; kicker: string; children: React.ReactNode }) {
  return (
    <div className="reveal">
      <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-brand-600">{kicker}</p>
      <h2 id={id} className="mt-2 text-2xl font-bold md:text-3xl">
        {children}
      </h2>
      <span aria-hidden="true" className="mt-3 block h-1 w-12 rounded-full bg-gradient-to-r from-brand-500 to-lime-400" />
    </div>
  );
}

function BrandChip({ brand, lang }: { brand: Brand; lang: Lang }) {
  const logo = brand.logo ? LOGOS[brand.logo] : null;
  return (
    <li className="flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-line">
      <span className="grid h-12 w-20 shrink-0 place-items-center rounded-xl bg-surface p-1.5">
        {logo ? (
          <Image src={logo} alt="" sizes="80px" className="max-h-full w-auto object-contain" />
        ) : (
          <span aria-hidden="true" className="font-display text-lg font-bold text-brand-700">
            {brand.name[lang]}
          </span>
        )}
      </span>
      <span className="min-w-0">
        <span className="block font-bold text-ink">{brand.name[lang]}</span>
        <span className="block text-sm text-muted">{brand.maker[lang]}</span>
      </span>
    </li>
  );
}

function Spotlight({ lang, id, icon, data, tone }: { lang: Lang; id: string; icon: 'oil' | 'droplet'; data: { title: L; body: L; sizes: string[]; brands: Brand[] }; tone: 'oil' | 'water' }) {
  return (
    <article aria-labelledby={id} className="reveal flex flex-col rounded-3xl bg-surface p-6 ring-1 ring-line md:p-7">
      <div className="flex items-center justify-between gap-4">
        <span className={`grid size-12 place-items-center rounded-2xl ${tone === 'oil' ? 'bg-amber-100 text-amber-700' : 'bg-sky-100 text-sky-700'}`}>
          <Icon name={icon} className="size-6" />
        </span>
        <ul className="flex gap-2" aria-label={t(lang, 'Sizes', 'سائز')}>
          {data.sizes.map((s) => (
            <li key={s} className="rounded-full bg-navy-900 px-3.5 py-1.5 font-display text-sm font-bold text-lime-300" dir="ltr">
              {s}
            </li>
          ))}
        </ul>
      </div>
      <h3 id={id} className="mt-5 text-xl font-bold md:text-2xl">
        {data.title[lang]}
      </h3>
      <p className="mt-3 leading-relaxed">{data.body[lang]}</p>
      <p className="mt-6 text-xs font-bold uppercase tracking-wider text-muted">{t(lang, 'Made for', 'جن کے لیے تیار')}</p>
      <ul className="mt-3 grid gap-2.5">
        {data.brands.map((b) => (
          <BrandChip key={b.name.en} brand={b} lang={lang} />
        ))}
      </ul>
    </article>
  );
}

function Gallery({ lang }: { lang: Lang }) {
  if (LP_MEDIA.length === 0) return null;
  return (
    <section aria-labelledby="lp-gallery" className="mt-16">
      <SectionTitle id="lp-gallery" kicker={t(lang, 'On the factory floor', 'فیکٹری کے اندر')}>
        {t(lang, 'See it being made', 'تیاری کے مناظر')}
      </SectionTitle>
      <ul className="mt-8 grid gap-5 sm:grid-cols-[4fr_3fr]">
        {LP_MEDIA.map((m, i) => {
          // A portrait clip sits beside two landscape ones; the 4:3 column split makes the heights match.
          const frame = m.portrait ? 'aspect-[3/4] sm:aspect-auto sm:min-h-0 sm:flex-1' : 'aspect-[4/3]';
          return (
            <li key={i} className={`reveal flex overflow-hidden rounded-3xl bg-navy-900 ring-1 ring-line ${m.portrait ? 'sm:row-span-2' : ''}`}>
              <figure className="flex w-full flex-col">
                {m.kind === 'video' ? (
                  <SilentVideo src={m.src} poster={m.poster} className={`${frame} w-full`} labels={{ play: t(lang, 'Play video', 'ویڈیو چلائیں'), pause: t(lang, 'Pause video', 'ویڈیو روکیں'), full: t(lang, 'Watch full screen', 'پوری اسکرین پر دیکھیں') }} />
                ) : (
                  <Image src={m.src} alt={m.alt[lang]} sizes="(min-width: 1024px) 26rem, (min-width: 640px) 45vw, 90vw" className={`${frame} w-full object-cover`} />
                )}
                {m.caption ? (
                  <figcaption className="flex items-start gap-2.5 px-5 py-4 text-sm leading-relaxed text-white/85">
                    <Icon name={m.kind === 'video' ? 'play' : 'zoom'} className="mt-0.5 size-4 shrink-0 text-lime-300" />
                    {m.caption[lang]}
                  </figcaption>
                ) : null}
              </figure>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/* ---------- Page ---------- */

export function LargePackView({ lang }: { lang: Lang }) {
  const path = ROUTES.largePack;
  return (
    <InnerPage
      lang={lang}
      path={path}
      title={META.largePack.title}
      description={META.largePack.description}
      banner={large}
      trail={[
        { name: N.products, path: ROUTES.productsSection },
        { name: N.largePack, path },
      ]}
      sidebar="products"
      schemaType="AboutPage"
    >
      {/* Opening */}
      <p className="reveal text-xl leading-relaxed text-ink md:text-2xl md:leading-relaxed">{LP_INTRO[lang]}</p>

      {/* The milestone */}
      <section aria-labelledby="lp-milestone" className="reveal relative mt-10 overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 p-6 text-white md:p-9">
        <Image src={large} alt="" fill sizes="(min-width: 1024px) 50rem, 100vw" className="-z-10 object-cover opacity-20 mix-blend-luminosity" />
        <div aria-hidden="true" className="absolute -end-24 -top-24 size-72 rounded-full bg-lime-300/25 blur-3xl" />
        <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-lime-200">{t(lang, 'Commercial production since', 'تجارتی پیداوار کا آغاز')}</p>
            <h2 id="lp-milestone" className="mt-2 font-display text-4xl font-bold text-white md:text-6xl">
              {LP_START[lang]}
            </h2>
          </div>
          <p className="max-w-xs text-white/85">
            {t(lang, 'The day our large-pack line began production: a new chapter for EcoPack.', 'وہ دن جب ہماری بڑی بوتلوں کی لائن نے پیداوار شروع کی: ایکوپیک کا ایک نیا باب۔')}
          </p>
        </div>
        <ul className="reveal-stagger relative mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {LP_STATS.map((s, i) => (
            <li key={s.label.en} style={{ '--i': i } as React.CSSProperties} className="flex flex-col justify-between rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur-sm">
              <span className="font-display text-2xl font-bold text-lime-300 md:text-3xl">{s.value[lang]}</span>
              <span className="mt-1 text-sm leading-snug text-white/85">{s.label[lang]}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* How it came together */}
      <section aria-labelledby="lp-story" className="mt-16">
        <SectionTitle id="lp-story" kicker={t(lang, 'Our story', 'ہماری کہانی')}>
          {t(lang, 'How it came together', 'یہ سفر کیسے طے ہوا')}
        </SectionTitle>
        <ol className="relative mt-8 space-y-8 ps-10 before:absolute before:inset-y-2 before:start-[0.9rem] before:w-0.5 before:rounded-full before:bg-gradient-to-b before:from-brand-500 before:via-lime-400 before:to-brand-200">
          {LP_TIMELINE.map((s, i) => (
            <li key={s.title.en} className="reveal relative">
              <span aria-hidden="true" className="absolute -start-10 top-0.5 grid size-8 place-items-center rounded-full bg-navy-900 font-display text-sm font-bold text-lime-300 ring-4 ring-white">
                {i + 1}
              </span>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-600">{s.tag[lang]}</p>
              <h3 className="mt-1 text-xl font-bold">{s.title[lang]}</h3>
              <p className="mt-2 leading-relaxed">{s.body[lang]}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* The family */}
      <section aria-labelledby="lp-family" className="mt-16">
        <SectionTitle id="lp-family" kicker={t(lang, 'What we make', 'ہم کیا بناتے ہیں')}>
          {t(lang, 'Big bottles for everyday life', 'روزمرہ زندگی کے لیے بڑی بوتلیں')}
        </SectionTitle>
        <div className="mt-8">
          <FamilyLineup lang={lang} />
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <Spotlight lang={lang} id="lp-oil" icon="oil" data={LP_OIL} tone="oil" />
          <Spotlight lang={lang} id="lp-water" icon="droplet" data={LP_WATER} tone="water" />
        </div>
      </section>

      {/* One pack, three parts */}
      <section aria-labelledby="lp-parts" className="mt-16">
        <SectionTitle id="lp-parts" kicker={t(lang, 'The complete pack', 'مکمل پیک')}>
          {t(lang, 'One pack. Three parts. All EcoPack.', 'ایک پیک، تین حصے، سب ایکوپیک کے۔')}
        </SectionTitle>
        <p className="reveal mt-5 max-w-2xl leading-relaxed">
          {t(
            lang,
            'Our customers get the whole pack from one place. Bottle, cap and handle are made to fit each other, checked together and delivered together.',
            'ہمارے کسٹمرز کو پورا پیک ایک ہی جگہ سے ملتا ہے۔ بوتل، ڈھکن اور ہینڈل ایک دوسرے کے لیے بنائے جاتے ہیں، ایک ساتھ جانچے جاتے ہیں اور ایک ساتھ فراہم کیے جاتے ہیں۔',
          )}
        </p>
        <ul className="reveal-stagger mt-8 grid gap-4 sm:grid-cols-3">
          {LP_PARTS.map((p, i) => (
            <li key={p.title.en} style={{ '--i': i } as React.CSSProperties} className="group rounded-3xl bg-white p-6 ring-1 ring-line transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/10">
              <span className="grid size-12 place-items-center rounded-2xl bg-lime-300/60 text-navy-900 transition group-hover:bg-lime-400">
                <Icon name={p.icon} className="size-6" />
              </span>
              <h3 className="mt-4 text-lg font-bold">{p.title[lang]}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed">{p.body[lang]}</p>
            </li>
          ))}
        </ul>
      </section>

      <Gallery lang={lang} />

      {/* Closing */}
      <aside className="reveal relative mt-16 overflow-hidden rounded-3xl bg-navy-900 p-8 text-white md:p-12">
        <div aria-hidden="true" className="absolute -end-16 -top-16 size-64 rounded-full bg-brand-500/35 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-20 -start-10 size-56 rounded-full bg-lime-400/15 blur-3xl" />
        <Icon name="quote" className="relative size-10 text-lime-300" />
        <h2 className="relative mt-4 max-w-2xl text-2xl font-bold text-white md:text-4xl">{LP_CLOSING.title[lang]}</h2>
        <p className="relative mt-4 max-w-2xl text-lg leading-relaxed text-white/80">{LP_CLOSING.body[lang]}</p>
        <div className="relative mt-8 flex flex-wrap gap-3">
          <ButtonLink href={localize(ROUTES.inquirySection, lang)} variant="accent" size="lg">
            {t(lang, 'Ask about large bottles', 'بڑی بوتلوں کے بارے میں پوچھیں')}
            <Icon name="arrow-right" className="size-5 rtl:rotate-180" />
          </ButtonLink>
          <ButtonLink href={localize(ROUTES.petBottles, lang)} variant="outline-light" size="lg">
            {t(lang, 'All PET bottles', 'تمام پیٹ بوتلیں')}
          </ButtonLink>
        </div>
      </aside>
    </InnerPage>
  );
}
