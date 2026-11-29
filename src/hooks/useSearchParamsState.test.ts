import { describe, expect, it } from 'vitest';
import { readSearch, writeSearch } from './useSearchParamsState';

describe('search in the URL', () => {
  it('reads defaults from an empty query', () => {
    expect(readSearch(new URLSearchParams())).toEqual({ text: '', subject: 'fiction', freeOnly: false });
  });

  it('round-trips a search', () => {
    const search = { text: 'dune', subject: 'science', freeOnly: true };
    expect(readSearch(new URLSearchParams(writeSearch(search)))).toEqual(search);
  });

  it('keeps the default search out of the URL', () => {
    expect(writeSearch({ text: '', subject: 'fiction' })).toBe(window.location.pathname);
  });
});
