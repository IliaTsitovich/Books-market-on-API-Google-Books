import type { Book, BookSearch, BooksPage, VolumeResponse, VolumesResponse } from './types';

export const PAGE_SIZE = 12;
const ENDPOINT = 'https://www.googleapis.com/books/v1/volumes';

export class BooksApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'BooksApiError';
    this.status = status;
  }
}

/** Google returns http covers with a page-curl effect; ask for a clean, larger https image instead. */
export function coverUrl(link?: string): string | undefined {
  if (!link) return undefined;
  const url = new URL(link.replace(/^http:/, 'https:'));
  url.searchParams.delete('edge');
  url.searchParams.set('fife', 'w480-h720');
  return url.toString();
}

export function toBook(volume: VolumeResponse): Book {
  const info = volume.volumeInfo;
  const sale = volume.saleInfo;
  const saleability = sale?.saleability;
  const price = sale?.retailPrice ?? sale?.listPrice;
  const isFree = saleability === 'FREE';

  return {
    id: volume.id,
    title: info.title?.trim() || 'Untitled',
    subtitle: info.subtitle,
    authors: info.authors ?? [],
    description: info.description,
    year: info.publishedDate?.slice(0, 4),
    pageCount: info.pageCount,
    category: info.categories?.[0],
    rating: info.averageRating,
    ratingsCount: info.ratingsCount,
    cover: coverUrl(info.imageLinks?.thumbnail ?? info.imageLinks?.smallThumbnail),
    price: price && !isFree ? price : undefined,
    isFree,
    canBuy: isFree || Boolean(price),
    link: sale?.buyLink ?? info.infoLink ?? info.previewLink,
  };
}

export function buildQuery({ text, subject }: BookSearch): string {
  const parts = [text.trim(), subject ? `subject:${subject}` : ''].filter(Boolean);
  return parts.join(' ') || 'subject:fiction';
}

export function buildUrl(search: BookSearch, startIndex: number, apiKey?: string): string {
  const url = new URL(ENDPOINT);
  url.searchParams.set('q', buildQuery(search));
  url.searchParams.set('startIndex', String(startIndex));
  url.searchParams.set('maxResults', String(PAGE_SIZE));
  url.searchParams.set('printType', 'books');
  url.searchParams.set('langRestrict', 'en');
  if (search.freeOnly) url.searchParams.set('filter', 'free-ebooks');
  if (apiKey) url.searchParams.set('key', apiKey);
  return url.toString();
}

export async function fetchBooks(
  search: BookSearch,
  startIndex: number,
  signal?: AbortSignal,
  apiKey: string | undefined = import.meta.env.VITE_GOOGLE_BOOKS_API_KEY
): Promise<BooksPage> {
  const response = await fetch(buildUrl(search, startIndex, apiKey), { signal });
  if (!response.ok) {
    throw new BooksApiError(
      response.status === 429 ? 'Too many requests. Try again in a minute.' : 'Books could not be loaded.',
      response.status
    );
  }

  const data = (await response.json()) as VolumesResponse;
  const items = data.items ?? [];
  const books = items.map(toBook);
  const next = startIndex + items.length;

  return {
    books,
    totalItems: data.totalItems,
    nextStartIndex: items.length === PAGE_SIZE && next < data.totalItems ? next : null,
  };
}
