import type { Book } from '../api/types';
import { formatAuthors } from '../lib/format';
import { BuyButton } from './BuyButton';
import { Cover } from './Cover';
import { Modal } from './Modal';
import { Price } from './Price';
import { Rating } from './Rating';
import styles from './BookDialog.module.css';

export function BookDialog({ book, onClose }: { book: Book | null; onClose: () => void }) {
  return (
    <Modal open={Boolean(book)} onClose={onClose} label={book?.title ?? 'Book details'}>
      {book && (
        <div className={styles.layout}>
          <div className={styles.coverCol}>
            <Cover book={book} size="large" />
          </div>
          <div className={styles.info}>
            {book.category && <p className={styles.category}>{book.category}</p>}
            <h2 className={styles.title}>{book.title}</h2>
            {book.subtitle && <p className={styles.subtitle}>{book.subtitle}</p>}
            <p className={styles.author}>{formatAuthors(book.authors)}</p>
            {book.rating ? <Rating value={book.rating} count={book.ratingsCount} /> : null}

            <dl className={styles.facts}>
              {book.year && (
                <div>
                  <dt>Published</dt>
                  <dd>{book.year}</dd>
                </div>
              )}
              {book.pageCount ? (
                <div>
                  <dt>Pages</dt>
                  <dd>{book.pageCount}</dd>
                </div>
              ) : null}
            </dl>

            {book.description && <p className={styles.description}>{book.description}</p>}

            <div className={styles.actions}>
              <Price book={book} />
              <BuyButton book={book} />
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}
