import { describe, expect, it } from 'vitest';
import { formatAuthors, formatCount, formatPrice } from './format';

describe('format', () => {
  it('formats prices with the currency', () => {
    expect(formatPrice({ amount: 19.99, currencyCode: 'PLN' })).toMatch(/^PLN\s19\.99$/);
  });

  it('shortens long author lists', () => {
    expect(formatAuthors([])).toBe('Unknown author');
    expect(formatAuthors(['A', 'B'])).toBe('A & B');
    expect(formatAuthors(['A', 'B', 'C'])).toBe('A & 2 more');
  });

  it('groups thousands', () => {
    expect(formatCount(1234)).toBe('1,234');
  });
});
