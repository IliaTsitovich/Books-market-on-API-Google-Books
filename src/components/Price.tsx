import type { Book } from '../api/types';
import { formatPrice } from '../lib/format';
import styles from './Price.module.css';

export function Price({ book }: { book: Book }) {
  if (book.isFree) return <span className={`${styles.price} ${styles.free}`}>Free</span>;
  if (book.price) return <span className={styles.price}>{formatPrice(book.price)}</span>;
  return <span className={styles.na}>Not sold here</span>;
}
