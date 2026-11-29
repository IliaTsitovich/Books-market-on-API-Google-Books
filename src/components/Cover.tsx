import { useState } from 'react';
import type { Book } from '../api/types';
import styles from './Cover.module.css';

export function Cover({ book, size = 'card' }: { book: Book; size?: 'card' | 'large' }) {
  const [failed, setFailed] = useState(false);

  if (!book.cover || failed) {
    return (
      <div className={`${styles.cover} ${styles.fallback} ${styles[size]}`} aria-hidden="true">
        <span className={styles.fallbackTitle}>{book.title}</span>
      </div>
    );
  }

  return (
    <img
      className={`${styles.cover} ${styles[size]}`}
      src={book.cover}
      alt=""
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
