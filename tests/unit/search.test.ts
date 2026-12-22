import { describe, expect, it } from 'vitest';
import { ROUTES } from '@/content/routes';
import { BUILT_ROUTES } from '@/content/site';
import { searchIndex } from '@/lib/search';
import { normalize, searchEntries } from '@/lib/search/match';

describe('site search', () => {
  const en = searchIndex('en');
  const ur = searchIndex('ur');

  it('indexes pages, team members and investor documents in both languages', () => {
    for (const idx of [en, ur]) {
      expect(idx.some((e) => e.kind === 'page')).toBe(true);
      expect(idx.some((e) => e.kind === 'team')).toBe(true);
      expect(idx.filter((e) => e.kind === 'document').length).toBeGreaterThan(100);
      expect(idx.every((e) => e.title.trim() && e.href)).toBe(true);
    }
  });

  it('only links to built pages or external documents', () => {
    for (const e of en) {
      if (e.href.startsWith('http')) continue;
      expect(BUILT_ROUTES.has(e.href.split('#')[0] || '/'), e.href).toBe(true);
    }
  });

  it('finds documents by every word of the query, title matches first', () => {
    const r = searchEntries(en, 'annual report 2026');
    expect(r[0]?.title).toBe('Annual Report - 30 June 2026');
    expect(searchEntries(en, 'hussain')[0]?.kind).toBe('team');
    expect(searchEntries(en, 'preforms').some((e) => e.href === ROUTES.petPreforms)).toBe(true);
    expect(searchEntries(en, '   ')).toEqual([]);
    expect(searchEntries(en, 'zzzz-no-such-thing')).toEqual([]);
  });

  it('searches Urdu titles, ignoring vowel marks', () => {
    expect(searchEntries(ur, 'سالانہ رپورٹ').length).toBeGreaterThan(5);
    expect(normalize('Directors’ Profiles')).toBe('directors profiles');
  });
});
