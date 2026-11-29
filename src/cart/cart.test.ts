import { describe, expect, it } from 'vitest';
import { toBook } from '../api/googleBooks';
import { forSale, volume } from '../test/fixtures';
import { CART_STORAGE_KEY, cartReducer, cartTotals, loadCart, saveCart, toCartItem } from './cart';

const priced = toBook(volume('1', {}, forSale(19.99)));
const cheap = toBook(volume('2', {}, forSale(6.09)));
const notForSale = toBook(volume('3'));

describe('cartReducer', () => {
  it('adds a book once', () => {
    let items = cartReducer([], { type: 'add', book: priced });
    items = cartReducer(items, { type: 'add', book: priced });
    expect(items.map((i) => i.id)).toEqual(['1']);
  });

  it('ignores books that cannot be bought', () => {
    expect(cartReducer([], { type: 'add', book: notForSale })).toEqual([]);
  });

  it('removes and clears', () => {
    const items = [toCartItem(priced), toCartItem(cheap)];
    expect(cartReducer(items, { type: 'remove', id: '1' }).map((i) => i.id)).toEqual(['2']);
    expect(cartReducer(items, { type: 'clear' })).toEqual([]);
  });
});

describe('cartTotals', () => {
  it('sums prices without floating point noise', () => {
    expect(cartTotals([toCartItem(priced), toCartItem(cheap)])).toEqual([{ currencyCode: 'PLN', amount: 26.08 }]);
  });

  it('keeps currencies apart', () => {
    const usd = toBook(volume('4', {}, forSale(10, 'USD')));
    expect(cartTotals([toCartItem(priced), toCartItem(usd)])).toHaveLength(2);
  });
});

describe('cart storage', () => {
  it('round-trips through localStorage', () => {
    saveCart([toCartItem(priced)]);
    expect(loadCart()).toEqual([toCartItem(priced)]);
  });

  it('survives corrupted data', () => {
    localStorage.setItem(CART_STORAGE_KEY, '{not json');
    expect(loadCart()).toEqual([]);
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify([{ id: 1 }, toCartItem(cheap)]));
    expect(loadCart().map((i) => i.id)).toEqual(['2']);
  });
});
