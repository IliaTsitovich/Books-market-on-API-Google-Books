import { afterEach, describe, expect, it, vi } from 'vitest';
import { BooksApiError, PAGE_SIZE, buildQuery, buildUrl, coverUrl, fetchBooks, toBook } from './googleBooks';
import { forSale, page, volume } from '../test/fixtures';

describe('coverUrl', () => {
  it('uses https, drops the page-curl effect and asks for a larger image', () => {
    const url = new URL(coverUrl('http://books.google.com/books/content?id=x&zoom=1&edge=curl')!);
    expect(url.protocol).toBe('https:');
    expect(url.searchParams.has('edge')).toBe(false);
    expect(url.searchParams.get('fife')).toBe('w480-h720');
  });

  it('returns undefined without a link', () => {
    expect(coverUrl(undefined)).toBeUndefined();
  });
});

describe('toBook', () => {
  it('maps a book for sale', () => {
    const book = toBook(volume('1', { publishedDate: '2018-06-05', averageRating: 4.5 }, forSale(19.99)));
    expect(book).toMatchObject({
      id: '1',
      title: 'Book 1',
      authors: ['Author 1'],
      year: '2018',
      rating: 4.5,
      price: { amount: 19.99, currencyCode: 'PLN' },
      isFree: false,
      canBuy: true,
    });
  });

  it('marks free books as buyable without a price', () => {
    const book = toBook(volume('2', {}, { saleability: 'FREE', listPrice: { amount: 0, currencyCode: 'PLN' } }));
    expect(book).toMatchObject({ isFree: true, canBuy: true, price: undefined });
  });

  it('cannot buy a book that is not for sale', () => {
    expect(toBook(volume('3')).canBuy).toBe(false);
  });

  it('fills gaps in incomplete data', () => {
    const book = toBook({ id: '4', volumeInfo: {} });
    expect(book).toMatchObject({ title: 'Untitled', authors: [], cover: undefined, canBuy: false });
  });
});

describe('buildQuery / buildUrl', () => {
  it('combines text and subject', () => {
    expect(buildQuery({ text: ' dune ', subject: 'fiction' })).toBe('dune subject:fiction');
  });

  it('falls back to fiction when nothing is chosen', () => {
    expect(buildQuery({ text: '', subject: '' })).toBe('subject:fiction');
  });

  it('adds paging, the free filter and the key', () => {
    const url = new URL(buildUrl({ text: 'classics', subject: '', freeOnly: true }, 24, 'KEY'));
    expect(url.searchParams.get('startIndex')).toBe('24');
    expect(url.searchParams.get('maxResults')).toBe(String(PAGE_SIZE));
    expect(url.searchParams.get('filter')).toBe('free-ebooks');
    expect(url.searchParams.get('key')).toBe('KEY');
  });
});

describe('fetchBooks', () => {
  afterEach(() => vi.unstubAllGlobals());

  function stubFetch(body: unknown, init: ResponseInit = { status: 200 }) {
    const fn = vi.fn().mockResolvedValue(new Response(JSON.stringify(body), init));
    vi.stubGlobal('fetch', fn);
    return fn;
  }

  it('returns the next start index while more pages exist', async () => {
    const items = Array.from({ length: PAGE_SIZE }, (_, i) => volume(String(i)));
    stubFetch(page(items, 100));
    const result = await fetchBooks({ text: '', subject: 'fiction' }, 0, undefined, 'KEY');
    expect(result.books).toHaveLength(PAGE_SIZE);
    expect(result.nextStartIndex).toBe(PAGE_SIZE);
  });

  it('stops on a short page', async () => {
    stubFetch(page([volume('a')], 100));
    const result = await fetchBooks({ text: '', subject: 'fiction' }, 0, undefined, 'KEY');
    expect(result.nextStartIndex).toBeNull();
  });

  it('handles a response with no items', async () => {
    stubFetch({ totalItems: 0 });
    const result = await fetchBooks({ text: 'zzzz', subject: '' }, 0, undefined, 'KEY');
    expect(result).toEqual({ books: [], totalItems: 0, nextStartIndex: null });
  });

  it('explains rate limits', async () => {
    stubFetch({}, { status: 429 });
    await expect(fetchBooks({ text: '', subject: '' }, 0, undefined, 'KEY')).rejects.toEqual(
      new BooksApiError('Too many requests. Try again in a minute.', 429)
    );
  });
});
