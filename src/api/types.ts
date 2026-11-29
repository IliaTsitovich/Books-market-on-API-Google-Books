export type Saleability = 'FOR_SALE' | 'FREE' | 'NOT_FOR_SALE' | 'FOR_PREORDER' | 'FOR_SALE_AND_RENTAL';

export interface Money {
  amount: number;
  currencyCode: string;
}

/** The subset of a Google Books volume the app reads. */
export interface VolumeResponse {
  id: string;
  volumeInfo: {
    title?: string;
    subtitle?: string;
    authors?: string[];
    description?: string;
    publishedDate?: string;
    pageCount?: number;
    categories?: string[];
    averageRating?: number;
    ratingsCount?: number;
    imageLinks?: { smallThumbnail?: string; thumbnail?: string };
    previewLink?: string;
    infoLink?: string;
  };
  saleInfo?: {
    saleability?: Saleability;
    listPrice?: Money;
    retailPrice?: Money;
    buyLink?: string;
  };
}

export interface VolumesResponse {
  totalItems: number;
  items?: VolumeResponse[];
}

export interface Book {
  id: string;
  title: string;
  subtitle?: string;
  authors: string[];
  description?: string;
  year?: string;
  pageCount?: number;
  category?: string;
  rating?: number;
  ratingsCount?: number;
  cover?: string;
  price?: Money;
  isFree: boolean;
  canBuy: boolean;
  link?: string;
}

export interface BooksPage {
  books: Book[];
  totalItems: number;
  nextStartIndex: number | null;
}

export interface BookSearch {
  /** Free text the user typed. */
  text: string;
  /** Google Books subject, e.g. "fiction". Empty means any subject. */
  subject: string;
  /** Only show free e-books. */
  freeOnly?: boolean;
}
