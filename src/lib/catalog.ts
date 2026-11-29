import type { BookSearch } from '../api/types';

export interface Category {
  label: string;
  subject: string;
}

/** A short, scannable list (Hick's law): the most browsed subjects first. */
export const CATEGORIES: Category[] = [
  { label: 'Fiction', subject: 'fiction' },
  { label: 'Business', subject: 'business' },
  { label: 'Psychology', subject: 'psychology' },
  { label: 'Science', subject: 'science' },
  { label: 'History', subject: 'history' },
  { label: 'Biography', subject: 'biography' },
  { label: 'Art', subject: 'art' },
  { label: 'Technology', subject: 'technology' },
  { label: 'Cooking', subject: 'cooking' },
  { label: 'Travel', subject: 'travel' },
  { label: 'Poetry', subject: 'poetry' },
  { label: 'Humor', subject: 'humor' },
];

export interface Collection {
  id: string;
  eyebrow: string;
  title: string;
  search: BookSearch;
  tone: 'violet' | 'rose' | 'green';
}

export const COLLECTIONS: Collection[] = [
  {
    id: 'entrepreneurs',
    eyebrow: 'Top picks',
    title: 'Books for entrepreneurs',
    search: { text: 'entrepreneurship', subject: 'business' },
    tone: 'violet',
  },
  {
    id: 'cozy',
    eyebrow: 'Weekend reading',
    title: 'Cozy mysteries',
    search: { text: 'cozy mystery', subject: 'fiction' },
    tone: 'rose',
  },
  {
    id: 'free',
    eyebrow: 'Free to read',
    title: 'Free classics',
    search: { text: 'classics', subject: 'fiction', freeOnly: true },
    tone: 'green',
  },
];

export const DEFAULT_SEARCH: BookSearch = { text: '', subject: 'fiction' };
