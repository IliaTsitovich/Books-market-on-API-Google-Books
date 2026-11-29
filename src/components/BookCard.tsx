import type { Book } from '../api/types';
import { formatAuthors } from '../lib/format';
import { BuyButton } from './BuyButton';
import { Cover } from './Cover';
import { Price } from './Price';
import { Rating } from './Rating';
import styles from './BookCard.module.css';

export function BookCard({ book, onOpen }: { book: Book; onOpen: (book: Book) => void }) {
  return (
    <article className={styles.card}>
      <button type="button" className={styles.coverButton} onClick={() => onOpen(book)} tabIndex={-1} aria-hidden="true">
        <Cover book={book} />
      </button>
      <div className={styles.body}>
        <h3 className={styles.title}>
          <button type="button" className={styles.titleButton} onClick={() => onOpen(book)}>
            {book.title}
          </button>
        </h3>
        <p className={styles.author}>{formatAuthors(book.authors)}</p>
        {book.rating ? <Rating value={book.rating} count={book.ratingsCount} /> : null}
        <div className={styles.footer}>
          <Price book={book} />
          <BuyButton book={book} block />
        </div>
      </div>
    </article>
  );
}
