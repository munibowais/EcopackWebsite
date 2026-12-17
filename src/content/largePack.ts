/**
 * "Large Pack Bottles" story page: EcoPack's 2019 move into large PET bottles for edible oil and
 * drinking water, made complete with the caps and handles.
 *
 * Facts and where they come from:
 *  - Commercial production of large size PET bottles from 28 June 2019, a project of about Rs 160 million:
 *    EcoPack's notice to PSX, reported by Mettis Global on 28 June 2019.
 *  - Customers and sizes (Canolive, Shama and Kausar oil bottles of 3 L and 6 L; Murree Sparkletts 12 L
 *    water bottles; caps and handles made by EcoPack): from EcoPack. Murree Brewery lists a 12 litre
 *    Sparkletts bottle; Canolive (Punjab Oil Mills) and Shama (Associated Industries) are already among the
 *    customers on the homepage.
 */
import type { StaticImageData } from 'next/image';
import type { L } from './i18n';

export const LP_START = { en: '28 June 2019', ur: '28 جون 2019' } satisfies L;

export const LP_INTRO: L = {
  en: 'In 2019 EcoPack took a bold step beyond the bottles it was known for. A new large-pack line came on stream, and within it a complete pack was born: the bottle, the cap and the handle, all made under one roof at Hattar. Today families across Pakistan pour their cooking oil and their drinking water from packs we made.',
  ur: '2019 میں ایکوپیک نے اپنی جانی پہچانی بوتلوں سے آگے ایک جرات مندانہ قدم اٹھایا۔ بڑی بوتلوں کی نئی لائن شروع ہوئی اور اس کے ساتھ ایک مکمل پیک وجود میں آیا: بوتل، ڈھکن اور ہینڈل، سب ہتار میں ایک ہی چھت تلے تیار۔ آج پاکستان بھر کے گھرانے اپنا کوکنگ آئل اور پینے کا پانی ہماری بنائی ہوئی بوتلوں سے استعمال کرتے ہیں۔',
};

export const LP_STATS: { value: L; label: L }[] = [
  { value: { en: 'Rs 160 m', ur: '16 کروڑ روپے' }, label: { en: 'invested in the large-pack line', ur: 'بڑی بوتلوں کی لائن میں سرمایہ کاری' } },
  { value: { en: '3 L · 6 L', ur: '3 · 6 لیٹر' }, label: { en: 'edible oil bottles', ur: 'خوردنی تیل کی بوتلیں' } },
  { value: { en: '12 L', ur: '12 لیٹر' }, label: { en: 'drinking water bottles', ur: 'پینے کے پانی کی بوتلیں' } },
  { value: { en: '3 in 1', ur: '3 میں 1' }, label: { en: 'bottle, cap and handle, all made in-house', ur: 'بوتل، ڈھکن اور ہینڈل، سب اپنی فیکٹری میں' } },
];

export const LP_TIMELINE: { tag: L; title: L; body: L }[] = [
  {
    tag: { en: 'June 2019', ur: 'جون 2019' },
    title: { en: 'The large-pack line comes alive', ur: 'بڑی بوتلوں کی لائن کا آغاز' },
    body: {
      en: 'After an investment of about Rs 160 million, commercial production of large size PET bottles began on 28 June 2019, built to meet the growing demand from our customers.',
      ur: 'تقریباً 16 کروڑ روپے کی سرمایہ کاری کے بعد 28 جون 2019 کو بڑی پیٹ بوتلوں کی تجارتی پیداوار شروع ہوئی، تاکہ ہمارے کسٹمرز کی بڑھتی ہوئی طلب پوری کی جا سکے۔',
    },
  },
  {
    tag: { en: 'Edible oil', ur: 'خوردنی تیل' },
    title: { en: 'Oil bottles for Canolive, Shama and Kausar', ur: 'کینولیو، شمع اور کوثر کے لیے تیل کی بوتلیں' },
    body: {
      en: 'The first large bottles off the line were for cooking oil: 3 litre bottles for the everyday kitchen and 6 litre bottles for bigger households, for three of the country’s well-known oil brands.',
      ur: 'لائن سے نکلنے والی پہلی بڑی بوتلیں کوکنگ آئل کے لیے تھیں: روزمرہ کچن کے لیے 3 لیٹر اور بڑے گھرانوں کے لیے 6 لیٹر کی بوتلیں، ملک کے تین معروف آئل برانڈز کے لیے۔',
    },
  },
  {
    tag: { en: 'Drinking water', ur: 'پینے کا پانی' },
    title: { en: '12 litre bottles for Murree Sparkletts', ur: 'مری اسپارکلیٹس کے لیے 12 لیٹر کی بوتلیں' },
    body: {
      en: 'Next came water. We began making the 12 litre bottle for Murree Sparkletts, the size homes and offices keep on hand for clean drinking water.',
      ur: 'اس کے بعد پانی کی باری آئی۔ ہم نے مری اسپارکلیٹس کے لیے 12 لیٹر کی بوتل بنانا شروع کی، وہ سائز جو گھروں اور دفاتر میں صاف پینے کے پانی کے لیے رکھا جاتا ہے۔',
    },
  },
  {
    tag: { en: 'The complete pack', ur: 'مکمل پیک' },
    title: { en: 'Caps and handles, made by us too', ur: 'ڈھکن اور ہینڈل بھی ہمارے تیار کردہ' },
    body: {
      en: 'A large bottle is only as good as the cap that seals it and the handle that carries it. So we make those as well, for every one of these bottles, and they fit perfectly because they are made for each other.',
      ur: 'بڑی بوتل اتنی ہی اچھی ہوتی ہے جتنا اسے بند کرنے والا ڈھکن اور اٹھانے والا ہینڈل۔ اس لیے ہم یہ بھی خود بناتے ہیں، ان تمام بوتلوں کے لیے، اور یہ بالکل درست بیٹھتے ہیں کیونکہ یہ ایک دوسرے کے لیے بنائے گئے ہیں۔',
    },
  },
];

export type Brand = { name: L; maker: L; logo?: 'canolive' | 'shama' | 'sparkletts' };

export const LP_OIL = {
  title: { en: 'Edible oil bottles', ur: 'خوردنی تیل کی بوتلیں' },
  body: {
    en: 'Cooking oil is heavy, it is poured every day, and it has to stay fresh to the last drop. Our 3 litre and 6 litre bottles are made to be strong, clear and easy to pour, with a cap that seals tight and a handle that takes the weight.',
    ur: 'کوکنگ آئل وزنی ہوتا ہے، روز انڈیلا جاتا ہے اور آخری قطرے تک تازہ رہنا چاہیے۔ ہماری 3 اور 6 لیٹر کی بوتلیں مضبوط، شفاف اور آسانی سے انڈیلنے والی بنائی جاتی ہیں، مضبوطی سے بند ہونے والے ڈھکن اور وزن اٹھانے والے ہینڈل کے ساتھ۔',
  },
  sizes: ['3 L', '6 L'],
  brands: [
    { name: { en: 'Canolive', ur: 'کینولیو' }, maker: { en: 'Punjab Oil Mills', ur: 'پنجاب آئل ملز' }, logo: 'canolive' },
    { name: { en: 'Shama', ur: 'شمع' }, maker: { en: 'Associated Industries', ur: 'ایسوسی ایٹڈ انڈسٹریز' }, logo: 'shama' },
    { name: { en: 'Kausar', ur: 'کوثر' }, maker: { en: 'Cooking oil', ur: 'کوکنگ آئل' } },
  ] satisfies Brand[],
};

export const LP_WATER = {
  title: { en: 'Drinking water bottles', ur: 'پینے کے پانی کی بوتلیں' },
  body: {
    en: 'A 12 litre bottle holds a family’s drinking water for days. It has to be crystal clear, light to lift and tough enough for the journey from plant to kitchen. That is the bottle we make for Murree Sparkletts.',
    ur: '12 لیٹر کی بوتل ایک گھرانے کا کئی دن کا پینے کا پانی رکھتی ہے۔ اسے بالکل شفاف، اٹھانے میں ہلکا اور پلانٹ سے کچن تک کے سفر کے لیے مضبوط ہونا چاہیے۔ یہی بوتل ہم مری اسپارکلیٹس کے لیے بناتے ہیں۔',
  },
  sizes: ['12 L'],
  brands: [{ name: { en: 'Murree Sparkletts', ur: 'مری اسپارکلیٹس' }, maker: { en: 'Murree Brewery', ur: 'مری بروری' }, logo: 'sparkletts' }] satisfies Brand[],
};

export const LP_PARTS: { icon: 'bottle' | 'shield' | 'briefcase'; title: L; body: L }[] = [
  {
    icon: 'bottle',
    title: { en: 'The bottle', ur: 'بوتل' },
    body: {
      en: 'Blown from our own preforms into clear, strong PET in 3, 6 and 12 litre sizes.',
      ur: 'ہمارے اپنے پریفارمز سے 3، 6 اور 12 لیٹر کی شفاف اور مضبوط پیٹ بوتلیں۔',
    },
  },
  {
    icon: 'shield',
    title: { en: 'The cap', ur: 'ڈھکن' },
    body: {
      en: 'Made to seal the neck it was designed for, keeping oil fresh and water pure.',
      ur: 'اسی گردن کے لیے بنایا گیا جس پر یہ لگتا ہے، تاکہ تیل تازہ اور پانی صاف رہے۔',
    },
  },
  {
    icon: 'briefcase',
    title: { en: 'The handle', ur: 'ہینڈل' },
    body: {
      en: 'Carries the full weight of a heavy bottle, so anyone can lift and pour with ease.',
      ur: 'بھری ہوئی وزنی بوتل کا پورا وزن اٹھاتا ہے، تاکہ ہر کوئی آسانی سے اٹھا اور انڈیل سکے۔',
    },
  },
];

export const LP_CLOSING: { title: L; body: L } = {
  title: {
    en: 'Every pour, every glass — packed by EcoPack',
    ur: 'ہر بار انڈیلا گیا تیل، ہر گلاس پانی — ایکوپیک کی پیکنگ میں',
  },
  body: {
    en: 'Each of these bottles passes through many hands at Hattar: the people who run the moulds, check every batch and load every truck. When a family lifts a bottle of oil or water by its handle, they are holding the work of this team. That is something to be proud of.',
    ur: 'ان میں سے ہر بوتل ہتار میں کئی ہاتھوں سے گزرتی ہے: مشینیں چلانے والے، ہر بیچ کو جانچنے والے اور ہر ٹرک لوڈ کرنے والے۔ جب کوئی گھرانا ہینڈل سے تیل یا پانی کی بوتل اٹھاتا ہے تو وہ اسی ٹیم کی محنت تھامے ہوتا ہے۔ یہ فخر کی بات ہے۔',
  },
};

/* ---------- Photos and videos of production ---------- */

/**
 * Production photos and videos, shown in the gallery in this order. The gallery appears once this
 * list has items.
 *  - Videos: in public/brand/media/large-pack/, given by their path from the site root. The poster is a
 *    still shown before the video plays. Mark portrait (upright) videos with portrait: true.
 *  - Photos: put them in src/assets/ecopack/large-pack/ and import them here (they are then resized
 *    and served in modern formats automatically).
 */
const VIDEOS = '/brand/media/large-pack';

export type LpMedia =
  | { kind: 'image'; src: StaticImageData; alt: L; caption?: L; portrait?: boolean }
  | { kind: 'video'; src: string; poster?: string; caption: L; portrait?: boolean };

export const LP_MEDIA: LpMedia[] = [
  {
    kind: 'video',
    src: `${VIDEOS}/1.mp4`,
    poster: `${VIDEOS}/1-poster.jpg`,
    portrait: true,
    caption: {
      en: 'Inside the blow moulder: preforms ride the feed rail, glow in the heating oven and are blown into shape.',
      ur: 'بلو مولڈر کے اندر: پریفارمز ریل پر آگے بڑھتے ہیں، ہیٹنگ اوون میں دہکتے ہیں اور بوتل کی شکل میں ڈھلتے ہیں۔',
    },
  },
  {
    kind: 'video',
    src: `${VIDEOS}/2.mp4`,
    poster: `${VIDEOS}/2-poster.jpg`,
    caption: {
      en: 'Large preforms go in, and big water bottles roll out on the conveyor.',
      ur: 'بڑے پریفارمز مشین میں جاتے ہیں اور پانی کی بڑی بوتلیں کنویئر پر باہر آتی ہیں۔',
    },
  },
  {
    kind: 'video',
    src: `${VIDEOS}/3.mp4`,
    poster: `${VIDEOS}/3-poster.jpg`,
    caption: {
      en: 'Fresh, crystal-clear large bottles leaving the blow moulder.',
      ur: 'بلو مولڈر سے نکلتی ہوئی تازہ اور بالکل شفاف بڑی بوتلیں۔',
    },
  },
];
