import type { Book } from '../api/types';
import { BookCard } from './BookCard';
import styles from './BookGrid.module.css';
import button from '../styles/button.module.css';

interface Props {
  books: Book[];
  isLoading: boolean;
  isError: boolean;
  errorMessage?: string;
  hasMore: boolean;
  isLoadingMore: boolean;
  onLoadMore: () => void;
  onRetry: () => void;
  onOpen: (book: Book) => void;
}

const SKELETONS = Array.from({ length: 8 }, (_, index) => index);

export function BookGrid({ books, isLoading, isError, errorMessage, hasMore, isLoadingMore, onLoadMore, onRetry, onOpen }: Props) {
  if (isLoading) {
    return (
      <ul className={styles.grid} aria-busy="true" aria-label="Loading books">
        {SKELETONS.map((index) => (
          <li key={index} className={styles.skeleton}>
            <span className={styles.skCover} />
            <span className={styles.skLine} />
            <span className={`${styles.skLine} ${styles.short}`} />
          </li>
        ))}
      </ul>
    );
  }

  if (isError && books.length === 0) {
    return (
      <div className={styles.state} role="alert">
        <p className={styles.stateTitle}>{errorMessage ?? 'Books could not be loaded.'}</p>
        <p>Check your connection and try again.</p>
        <button type="button" className={`${button.button} ${button.primary}`} onClick={onRetry}>
          Try again
        </button>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className={styles.state}>
        <p className={styles.stateTitle}>No books found</p>
        <p>Try a shorter search or another subject.</p>
      </div>
    );
  }

  return (
    <>
      <ul className={styles.grid}>
        {books.map((book) => (
          <li key={book.id}>
            <BookCard book={book} onOpen={onOpen} />
          </li>
        ))}
      </ul>
      {hasMore && (
        <div className={styles.more}>
          <button
            type="button"
            className={`${button.button} ${button.secondary}`}
            onClick={onLoadMore}
            disabled={isLoadingMore}
          >
            {isLoadingMore ? 'Loading…' : 'Show more books'}
          </button>
        </div>
      )}
    </>
  );
}
