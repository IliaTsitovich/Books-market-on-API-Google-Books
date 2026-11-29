import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react';
import type { Book } from '../api/types';
import { cartReducer, cartTotals, loadCart, saveCart, CART_STORAGE_KEY, type CartItem } from './cart';
import type { Money } from '../api/types';

interface CartValue {
  items: CartItem[];
  totals: Money[];
  has: (id: string) => boolean;
  add: (book: Book) => void;
  remove: (id: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, () => loadCart());

  useEffect(() => saveCart(items), [items]);

  // Keep several open tabs in step.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === CART_STORAGE_KEY) dispatch({ type: 'replace', items: loadCart() });
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const has = useCallback((id: string) => items.some((item) => item.id === id), [items]);
  const add = useCallback((book: Book) => dispatch({ type: 'add', book }), []);
  const remove = useCallback((id: string) => dispatch({ type: 'remove', id }), []);
  const clear = useCallback(() => dispatch({ type: 'clear' }), []);
  const totals = useMemo(() => cartTotals(items), [items]);

  const value = useMemo(() => ({ items, totals, has, add, remove, clear }), [items, totals, has, add, remove, clear]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components -- the hook belongs next to its provider
export function useCart(): CartValue {
  const value = useContext(CartContext);
  if (!value) throw new Error('useCart must be used inside <CartProvider>');
  return value;
}
