/** Search matching, kept apart from the index builder so the browser bundle doesn't pull in the site content. */
export type SearchKind = 'page' | 'team' | 'document';
export type SearchEntry = { title: string; detail: string; href: string; kind: SearchKind };

/** Lower-case, strip accents and punctuation, so "Directors’" matches "directors". */
export function normalize(s: string): string {
  return s
    .normalize('NFKD')
    .replace(/\p{M}/gu, '') // accents, and Urdu vowel marks
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

/** Entries containing every word of the query, title matches first. */
export function searchEntries(index: SearchEntry[], query: string, limit = 50): SearchEntry[] {
  const words = normalize(query).split(' ').filter(Boolean);
  if (!words.length) return [];
  const scored: { e: SearchEntry; score: number; i: number }[] = [];
  index.forEach((e, i) => {
    const title = normalize(e.title);
    const all = `${title} ${normalize(e.detail)}`;
    if (!words.every((w) => all.includes(w))) return;
    const score = words.reduce((s, w) => s + (title.startsWith(w) ? 3 : title.includes(w) ? 2 : 0), 0) + (e.kind === 'page' ? 1 : 0);
    scored.push({ e, score, i });
  });
  return scored
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, limit)
    .map((s) => s.e);
}
