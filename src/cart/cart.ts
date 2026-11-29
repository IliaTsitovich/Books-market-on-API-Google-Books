import type { Book, Money } from '../api/types';

export interface CartItem {
  id: string;
  title: string;
  authors: string[];
  cover?: string;
  price?: Money;
  isFree: boolean;
}

export type CartAction =
  | { type: 'add'; book: Book }
  | { type: 'remove'; id: string }
  | { type: 'clear' }
  | { type: 'replace'; items: CartItem[] };

export function toCartItem({ id, title, authors, cover, price, isFree }: Book): CartItem {
  return { id, title, authors, cover, price, isFree };
}

export function cartReducer(items: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case 'add':
      if (!action.book.canBuy || items.some((item) => item.id === action.book.id)) return items;
      return [...items, toCartItem(action.book)];
    case 'remove':
      return items.filter((item) => item.id !== action.id);
    case 'clear':
      return [];
    case 'replace':
      return action.items;
  }
}

/** Totals per currency: Google prices a store's books in that store's currency, but never assume one. */
export function cartTotals(items: CartItem[]): Money[] {
  const totals = new Map<string, number>();
  for (const { price } of items) {
    if (!price) continue;
    totals.set(price.currencyCode, (totals.get(price.currencyCode) ?? 0) + price.amount);
  }
  return [...totals].map(([currencyCode, amount]) => ({
    currencyCode,
    amount: Math.round(amount * 100) / 100,
  }));
}

export const CART_STORAGE_KEY = 'bookshop:cart';

export function loadCart(storage: Storage = window.localStorage): CartItem[] {
  try {
    const parsed: unknown = JSON.parse(storage.getItem(CART_STORAGE_KEY) ?? '[]');
    return Array.isArray(parsed) ? parsed.filter(isCartItem) : [];
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[], storage: Storage = window.localStorage): void {
  try {
    storage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Storage full or blocked: the cart still works for this visit.
  }
}

function isCartItem(value: unknown): value is CartItem {
  if (typeof value !== 'object' || value === null) return false;
  const item = value as Record<string, unknown>;
  return typeof item.id === 'string' && typeof item.title === 'string' && Array.isArray(item.authors);
}
