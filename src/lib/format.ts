import type { Money } from '../api/types';

export function formatPrice({ amount, currencyCode }: Money, locale = 'en-US'): string {
  return new Intl.NumberFormat(locale, { style: 'currency', currency: currencyCode }).format(amount);
}

export function formatAuthors(authors: string[]): string {
  if (authors.length === 0) return 'Unknown author';
  if (authors.length <= 2) return authors.join(' & ');
  return `${authors[0]} & ${authors.length - 1} more`;
}

export function formatCount(n: number, locale = 'en-US'): string {
  return new Intl.NumberFormat(locale).format(n);
}
