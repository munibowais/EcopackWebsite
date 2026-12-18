import Image, { type StaticImageData } from "next/image";
import logoCanolive from "@/assets/ecopack/clients/canolive.png";
import logoSparkletts from "@/assets/ecopack/clients/murree-sparkletts.webp";
import logoShama from "@/assets/ecopack/clients/shama.png";
import large from "@/assets/ecopack/products/large-bottles.jpg";
import { InViewGroup } from "@/components/ecopack/InViewGroup";
import { Icon } from "@/components/Icon";
import { CountUp } from "@/components/inner/CountUp";
import { InnerPage } from "@/components/inner/InnerPage";
import { SilentVideo } from "@/components/inner/SilentVideo";
import { ButtonLink } from "@/components/ui/Button";
import { localize, type L, type Lang } from "@/content/i18n";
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
} from "@/content/largePack";
import { META } from "@/content/pages";
import { ROUTES } from "@/content/routes";
import { NAV_LABELS as N } from "@/content/site";

const LOGOS: Record<NonNullable<Brand["logo"]>, StaticImageData> = {
  canolive: logoCanolive,
  shama: logoShama,
  sparkletts: logoSparkletts,
};
const t = (lang: Lang, en: string, ur: string) => (lang === "ur" ? ur : en);

/* ---------- The large-pack family, drawn as simple silhouettes ---------- */

const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

/** One bottle, drawn in a 60 x 100 box with its base on y = 100. */
function Bottle({
  id,
  kind,
  x,
  base,
  scale,
  fill,
  label,
  sub,
  delay,
}: {
  id: string;
  kind: "oil" | "water";
  x: number;
  base: number;
  scale: number;
  fill: string;
  label: string;
  sub: string;
  delay: number;
}) {
  const body =
    kind === "oil"
      ? "M14 22 Q30 14 46 22 L52 34 L52 94 Q52 100 46 100 L14 100 Q8 100 8 94 L8 34 Z"
      : "M10 26 Q30 16 50 26 L52 32 L52 94 Q52 100 46 100 L14 100 Q8 100 8 94 L8 32 Z";
  return (
    <g className="lp-bottle" style={d(delay)}>
      <g className="lp-bob" style={d(delay * 3)}>
        <g transform={`translate(${x} ${base - 100 * scale}) scale(${scale})`}>
          <clipPath id={id}>
            <path d={body} />
          </clipPath>
          {/* Handle */}
          {kind === "oil" ? (
            <path
              d="M44 21 C60 20 62 44 52 50"
              fill="none"
              stroke="var(--color-lime-400)"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M17 11 Q30 -7 43 11"
              fill="none"
              stroke="var(--color-lime-400)"
              strokeWidth="4"
              strokeLinecap="round"
            />
          )}
          {/* Neck and cap */}
          <rect
            x={kind === "oil" ? 24 : 25}
            y={kind === "oil" ? 8 : 12}
            width={kind === "oil" ? 12 : 10}
            height="8"
            fill="#ffffff"
            fillOpacity=".55"
          />
          <rect
            className="lp-cap"
            style={d(delay + 1.4)}
            x={kind === "oil" ? 22 : 23}
            y={kind === "oil" ? 1 : 5}
            width={kind === "oil" ? 16 : 14}
            height="8"
            rx="2"
            fill="var(--color-brand-500)"
          />
          {/* Body with the liquid inside */}
          <path d={body} fill="#ffffff" fillOpacity=".12" />
          <g clipPath={`url(#${id})`}>
            <rect
              className="lp-fill"
              style={d(delay + 0.4)}
              x="0"
              y={kind === "oil" ? 40 : 34}
              width="60"
              height="70"
              fill={fill}
            />
            {[14, 26, 38, 46].map((cx, i) => (
              <circle
                key={cx}
                className="lp-bubble"
                style={d(delay + 1.8 + i * 0.9)}
                cx={cx}
                cy="96"
                r={1.2 + (i % 2) * 0.8}
                fill="#ffffff"
                fillOpacity=".7"
              />
            ))}
            <rect
              x="13"
              y="30"
              width="5"
              height="62"
              rx="2.5"
              fill="#ffffff"
              fillOpacity=".35"
            />
            {kind === "water" ? (
              <g stroke="#ffffff" strokeOpacity=".35" strokeWidth="1.2">
                <line x1="8" y1="52" x2="52" y2="52" />
                <line x1="8" y1="72" x2="52" y2="72" />
              </g>
            ) : null}
          </g>
          <path
            d={body}
            fill="none"
            stroke="#ffffff"
            strokeOpacity=".85"
            strokeWidth={1.6 / scale}
          />
        </g>
      </g>
      <text
        x={x + 30 * scale}
        y={base + 26}
        textAnchor="middle"
        className="fill-white font-display text-[20px] font-bold"
      >
        {label}
      </text>
      <text
        x={x + 30 * scale}
        y={base + 44}
        textAnchor="middle"
        className="fill-white/65 text-[11px] font-semibold"
      >
        {sub}
      </text>
    </g>
  );
}

function FamilyLineup({ lang }: { lang: Lang }) {
  // Heights follow the cube root of the volume, so the bottles look in proportion to each other.
  const base = 212;
  const oil = "#e9b52b";
  const water = "#7cc7ee";
  return (
    <InViewGroup className="lp">
      <figure className="lp-up relative overflow-hidden rounded-3xl bg-navy-900 p-6 md:p-8">
        <div
          aria-hidden="true"
          className="csr-blob absolute -start-20 -top-24 size-72 rounded-full bg-brand-500/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="csr-blob csr-blob-2 absolute -bottom-24 -end-10 size-64 rounded-full bg-lime-400/15 blur-3xl"
        />
        <svg
          viewBox="0 0 400 262"
          className="relative mx-auto block h-auto w-full max-w-lg overflow-visible"
          role="img"
          aria-label={t(
            lang,
            "3 litre and 6 litre edible oil bottles beside a 12 litre water bottle, each with its cap and handle",
            "3 اور 6 لیٹر کی تیل کی بوتلیں اور 12 لیٹر کی پانی کی بوتل، ہر ایک اپنے ڈھکن اور ہینڈل کے ساتھ",
          )}
          style={{ direction: "ltr" }}
        >
          <line
            className="lp-floor"
            x1="12"
            y1={base + 0.5}
            x2="388"
            y2={base + 0.5}
            stroke="#ffffff"
            strokeOpacity=".2"
          />
          <Bottle
            id="lp-b3"
            kind="oil"
            x={22}
            base={base}
            scale={1.26}
            fill={oil}
            label="3 L"
            sub={t(lang, "EDIBLE OIL", "خوردنی تیل")}
            delay={0.15}
          />
          <Bottle
            id="lp-b6"
            kind="oil"
            x={128}
            base={base}
            scale={1.59}
            fill={oil}
            label="6 L"
            sub={t(lang, "EDIBLE OIL", "خوردنی تیل")}
            delay={0.35}
          />
          <Bottle
            id="lp-b12"
            kind="water"
            x={254}
            base={base}
            scale={2.0}
            fill={water}
            label="12 L"
            sub={t(lang, "DRINKING WATER", "پینے کا پانی")}
            delay={0.55}
          />
        </svg>
        <figcaption
          className="lp-up relative mt-4 text-center text-sm text-white/70"
          style={d(1.6)}
        >
          {t(
            lang,
            "Our large-pack family: every bottle leaves Hattar with its own EcoPack cap and handle.",
            "ہماری بڑی بوتلوں کا خاندان: ہر بوتل اپنے ایکوپیک ڈھکن اور ہینڈل کے ساتھ ہتار سے روانہ ہوتی ہے۔",
          )}
        </figcaption>
      </figure>
    </InViewGroup>
  );
}

/* ---------- Building blocks ---------- */

function SectionTitle({
  id,
  kicker,
  children,
}: {
  id: string;
  kicker: string;
  children: React.ReactNode;
}) {
  return (
    <InViewGroup className="lp">
      <p className="lp-up font-display text-xs font-bold uppercase tracking-[0.18em] text-brand-600">
        {kicker}
      </p>
      <h2
        id={id}
        className="lp-up mt-2 text-xl font-bold md:text-2xl"
        style={d(0.1)}
      >
        {children}
      </h2>
      <span
        aria-hidden="true"
        className="lp-bar mt-3 block h-1 w-12 rounded-full bg-gradient-to-r from-brand-500 to-lime-400"
        style={d(0.3)}
      />
    </InViewGroup>
  );
}

function BrandChip({
  brand,
  lang,
  delay,
}: {
  brand: Brand;
  lang: Lang;
  delay: number;
}) {
  const logo = brand.logo ? LOGOS[brand.logo] : null;
  return (
    <li
      className="lp-up group flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-line transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-900/10 hover:ring-brand-300"
      style={d(delay)}
    >
      <span className="grid h-11 w-18 shrink-0 place-items-center rounded-xl bg-surface p-1.5">
        {logo ? (
          <Image
            src={logo}
            alt=""
            sizes="72px"
            className="max-h-full w-auto object-contain transition duration-500 group-hover:scale-110"
          />
        ) : (
          <span
            aria-hidden="true"
            className="font-display text-base font-bold text-brand-700 transition duration-500 group-hover:scale-110"
          >
            {brand.name[lang]}
          </span>
        )}
      </span>
      <span className="min-w-0">
        <span className="block text-[0.95rem] font-bold text-ink">
          {brand.name[lang]}
        </span>
        <span className="block text-xs text-muted">{brand.maker[lang]}</span>
      </span>
    </li>
  );
}

function Spotlight({
  lang,
  id,
  icon,
  data,
  tone,
  from,
}: {
  lang: Lang;
  id: string;
  icon: "oil" | "droplet";
  data: { title: L; body: L; sizes: string[]; brands: Brand[] };
  tone: "oil" | "water";
  from: "start" | "end";
}) {
  return (
    <InViewGroup className="lp flex">
      <article
        aria-labelledby={id}
        className={`${from === "start" ? "lp-slide-s" : "lp-slide-e"} flex w-full flex-col rounded-3xl bg-surface p-6 ring-1 ring-line transition hover:shadow-xl hover:shadow-brand-900/10`}
      >
        <div className="flex items-center justify-between gap-4">
          <span
            className={`lp-pop grid size-11 place-items-center rounded-2xl ${tone === "oil" ? "bg-amber-100 text-amber-700" : "bg-sky-100 text-sky-700"}`}
            style={d(0.3)}
          >
            <Icon name={icon} className="csr-bob size-5" />
          </span>
          <ul className="flex gap-2" aria-label={t(lang, "Sizes", "سائز")}>
            {data.sizes.map((s, i) => (
              <li
                key={s}
                className="lp-pop rounded-full bg-navy-900 px-3 py-1 font-display text-sm font-bold text-lime-300"
                style={d(0.45 + i * 0.12)}
                dir="ltr"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
        <h3 id={id} className="mt-5 text-lg font-bold md:text-xl">
          {data.title[lang]}
        </h3>
        <p className="mt-2 text-[0.95rem] leading-relaxed">{data.body[lang]}</p>
        <p className="mt-5 text-xs font-bold uppercase tracking-wider text-muted">
          {t(lang, "Made for", "جن کے لیے تیار")}
        </p>
        <ul className="mt-3 grid gap-2.5">
          {data.brands.map((b, i) => (
            <BrandChip
              key={b.name.en}
              brand={b}
              lang={lang}
              delay={0.5 + i * 0.15}
            />
          ))}
        </ul>
      </article>
    </InViewGroup>
  );
}

function Gallery({ lang }: { lang: Lang }) {
  if (LP_MEDIA.length === 0) return null;
  return (
    <section aria-labelledby="lp-gallery" className="mt-14">
      <SectionTitle
        id="lp-gallery"
        kicker={t(lang, "On the factory floor", "فیکٹری کے اندر")}
      >
        {t(lang, "See it being made", "تیاری کے مناظر")}
      </SectionTitle>
      <InViewGroup className="lp">
        <ul className="mt-7 grid gap-5 sm:grid-cols-[4fr_3fr]">
          {LP_MEDIA.map((m, i) => {
            // A portrait clip sits beside two landscape ones; the 4:3 column split makes the heights match.
            const frame = m.portrait
              ? "aspect-[3/4] sm:aspect-auto sm:min-h-0 sm:flex-1"
              : "aspect-[4/3]";
            return (
              <li
                key={i}
                className={`lp-zoom flex overflow-hidden rounded-3xl bg-navy-900 ring-1 ring-line ${m.portrait ? "sm:row-span-2" : ""}`}
                style={d(i * 0.15)}
              >
                <figure className="flex w-full flex-col">
                  {m.kind === "video" ? (
                    <SilentVideo
                      src={m.src}
                      poster={m.poster}
                      className={`${frame} w-full`}
                      labels={{
                        play: t(lang, "Play video", "ویڈیو چلائیں"),
                        pause: t(lang, "Pause video", "ویڈیو روکیں"),
                        full: t(
                          lang,
                          "Watch full screen",
                          "پوری اسکرین پر دیکھیں",
                        ),
                      }}
                    />
                  ) : (
                    <Image
                      src={m.src}
                      alt={m.alt[lang]}
                      sizes="(min-width: 1024px) 26rem, (min-width: 640px) 45vw, 90vw"
                      className={`${frame} w-full object-cover`}
                    />
                  )}
                  {m.caption ? (
                    <figcaption className="flex items-start gap-2.5 px-5 py-4 text-sm leading-relaxed text-white/85">
                      <Icon
                        name={m.kind === "video" ? "play" : "zoom"}
                        className="mt-0.5 size-4 shrink-0 text-lime-300"
                      />
                      {m.caption[lang]}
                    </figcaption>
                  ) : null}
                </figure>
              </li>
            );
          })}
        </ul>
      </InViewGroup>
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
      <InViewGroup className="lp">
        <p className="lp-up text-[1.05rem] leading-relaxed text-ink md:text-lg md:leading-relaxed">
          {LP_INTRO[lang]}
        </p>
      </InViewGroup>

      {/* The milestone */}
      <InViewGroup className="lp mt-8">
        <section
          aria-labelledby="lp-milestone"
          className="lp-zoom relative isolate overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 p-6 text-white md:p-8"
        >
          <Image
            src={large}
            alt=""
            fill
            sizes="(min-width: 1024px) 50rem, 100vw"
            className="ken-burns -z-10 object-cover opacity-20 mix-blend-luminosity"
          />
          <div
            aria-hidden="true"
            className="csr-blob absolute -end-24 -top-24 -z-10 size-72 rounded-full bg-lime-300/25 blur-3xl"
          />
          <span
            aria-hidden="true"
            className="csr-sheen pointer-events-none absolute inset-y-0 -start-1/4 -z-10 w-1/5 bg-gradient-to-r from-transparent via-white/15 to-transparent"
          />
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p
                className="lp-up text-xs font-bold uppercase tracking-[0.2em] text-lime-200"
                style={d(0.2)}
              >
                {t(
                  lang,
                  "Commercial production since",
                  "تجارتی پیداوار کا آغاز",
                )}
              </p>
              <h2
                id="lp-milestone"
                className="lp-pop mt-2 origin-[left_center] font-display text-3xl font-bold text-white rtl:origin-[right_center] md:text-5xl"
                style={d(0.35)}
              >
                {LP_START[lang]}
              </h2>
            </div>
            <p className="lp-up max-w-xs text-sm text-white/85" style={d(0.55)}>
              {t(
                lang,
                "The day our large-pack line began production: a new chapter for EcoPack.",
                "وہ دن جب ہماری بڑی بوتلوں کی لائن نے پیداوار شروع کی: ایکوپیک کا ایک نیا باب۔",
              )}
            </p>
          </div>
          <ul className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {LP_STATS.map((s, i) => (
              <li
                key={s.label.en}
                style={d(0.6 + i * 0.12)}
                className="lp-up flex flex-col justify-between rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur-sm transition hover:-translate-y-1 hover:bg-white/15"
              >
                <CountUp
                  text={s.value[lang]}
                  className="font-display text-xl font-bold text-lime-300 md:text-2xl"
                />
                <span className="mt-1 text-xs leading-snug text-white/85 md:text-sm">
                  {s.label[lang]}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </InViewGroup>

      {/* How it came together */}
      <section aria-labelledby="lp-story" className="mt-14">
        <SectionTitle
          id="lp-story"
          kicker={t(lang, "Our story", "ہماری کہانی")}
        >
          {t(lang, "How it came together", "یہ سفر کیسے طے ہوا")}
        </SectionTitle>
        <InViewGroup className="lp">
          <div className="relative mt-7">
            <span
              aria-hidden="true"
              className="lp-line absolute inset-y-2 start-[0.9rem] w-0.5 rounded-full bg-gradient-to-b from-brand-500 via-lime-400 to-brand-200"
            />
            <ol className="relative space-y-7 ps-10">
              {LP_TIMELINE.map((s, i) => (
                <li
                  key={s.title.en}
                  className="lp-slide-e relative"
                  style={d(0.25 + i * 0.3)}
                >
                  <span
                    aria-hidden="true"
                    className="lp-pop absolute -start-10 top-0.5 grid size-8 place-items-center rounded-full bg-navy-900 font-display text-sm font-bold text-lime-300 ring-4 ring-white"
                    style={d(0.2 + i * 0.3)}
                  >
                    {i + 1}
                  </span>
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-600">
                    {s.tag[lang]}
                  </p>
                  <h3 className="mt-1 text-lg font-bold">{s.title[lang]}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed">
                    {s.body[lang]}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </InViewGroup>
      </section>

      {/* The family */}
      <section aria-labelledby="lp-family" className="mt-14">
        <SectionTitle
          id="lp-family"
          kicker={t(lang, "What we make", "ہم کیا بناتے ہیں")}
        >
          {t(
            lang,
            "Big bottles for everyday life",
            "روزمرہ زندگی کے لیے بڑی بوتلیں",
          )}
        </SectionTitle>
        <div className="mt-7">
          <FamilyLineup lang={lang} />
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Spotlight
            lang={lang}
            id="lp-oil"
            icon="oil"
            data={LP_OIL}
            tone="oil"
            from="start"
          />
          <Spotlight
            lang={lang}
            id="lp-water"
            icon="droplet"
            data={LP_WATER}
            tone="water"
            from="end"
          />
        </div>
      </section>

      {/* One pack, three parts */}
      <section aria-labelledby="lp-parts" className="mt-14">
        <SectionTitle
          id="lp-parts"
          kicker={t(lang, "The complete pack", "مکمل پیک")}
        >
          {t(
            lang,
            "One pack. Three parts. All EcoPack.",
            "ایک پیک، تین حصے، سب ایکوپیک کے۔",
          )}
        </SectionTitle>
        <InViewGroup className="lp">
          <p className="lp-up mt-4 max-w-2xl text-[0.95rem] leading-relaxed">
            {t(
              lang,
              "Our customers get the whole pack from one place. Bottle, cap and handle are made to fit each other, checked together and delivered together.",
              "ہمارے کسٹمرز کو پورا پیک ایک ہی جگہ سے ملتا ہے۔ بوتل، ڈھکن اور ہینڈل ایک دوسرے کے لیے بنائے جاتے ہیں، ایک ساتھ جانچے جاتے ہیں اور ایک ساتھ فراہم کیے جاتے ہیں۔",
            )}
          </p>
          <ul className="mt-7 grid gap-4 sm:grid-cols-3">
            {LP_PARTS.map((p, i) => (
              <li
                key={p.title.en}
                style={d(0.15 + i * 0.15)}
                className="lp-up group rounded-3xl bg-white p-5 ring-1 ring-line transition hover:-translate-y-1.5 hover:shadow-xl hover:shadow-brand-900/10 hover:ring-brand-300"
              >
                <span
                  className="lp-pop grid size-11 place-items-center rounded-2xl bg-lime-300/60 text-navy-900 transition group-hover:rotate-6 group-hover:scale-110 group-hover:bg-lime-400"
                  style={d(0.35 + i * 0.15)}
                >
                  <Icon name={p.icon} className="size-5" />
                </span>
                <h3 className="mt-4 text-base font-bold">{p.title[lang]}</h3>
                <p className="mt-1.5 text-sm leading-relaxed">{p.body[lang]}</p>
              </li>
            ))}
          </ul>
        </InViewGroup>
      </section>

      <Gallery lang={lang} />

      {/* Closing */}
      <InViewGroup className="lp mt-14">
        <aside className="lp-zoom relative isolate overflow-hidden rounded-3xl bg-navy-900 p-7 text-white md:p-10">
          <div
            aria-hidden="true"
            className="csr-blob absolute -end-16 -top-16 -z-10 size-64 rounded-full bg-brand-500/35 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="csr-blob csr-blob-2 absolute -bottom-20 -start-10 -z-10 size-56 rounded-full bg-lime-400/15 blur-3xl"
          />
          <span className="lp-pop inline-block" style={d(0.3)}>
            <Icon name="quote" className="size-9 text-lime-300" />
          </span>
          <h2
            className="lp-up mt-3 max-w-2xl text-xl font-bold text-white md:text-3xl"
            style={d(0.45)}
          >
            {LP_CLOSING.title[lang]}
          </h2>
          <p
            className="lp-up mt-3 max-w-2xl leading-relaxed text-white/80"
            style={d(0.6)}
          >
            {LP_CLOSING.body[lang]}
          </p>
          <div className="lp-up mt-7 flex flex-wrap gap-3" style={d(0.8)}>
            <ButtonLink
              href={localize(ROUTES.inquirySection, lang)}
              variant="accent"
            >
              {t(
                lang,
                "Ask about large bottles",
                "بڑی بوتلوں کے بارے میں پوچھیں",
              )}
              <Icon name="arrow-right" className="size-5 rtl:rotate-180" />
            </ButtonLink>
            <ButtonLink
              href={localize(ROUTES.petBottles, lang)}
              variant="outline-light"
            >
              {t(lang, "All PET bottles", "تمام پیٹ بوتلیں")}
            </ButtonLink>
          </div>
        </aside>
      </InViewGroup>
    </InnerPage>
  );
}
