import type { Book } from '../api/types';
import styles from './Hero.module.css';

interface Props {
  covers: Book[];
  onBrowse: () => void;
}

export function Hero({ covers, onBrowse }: Props) {
  const fan = covers.filter((book) => book.cover).slice(0, 3);

  return (
    <section className={`container ${styles.hero}`} aria-labelledby="hero-title">
      <div className={styles.copy}>
        <p className={styles.eyebrow}>Powered by the Google Books API</p>
        <h1 id="hero-title" className={styles.title}>
          Find your next <em>favourite</em> book
        </h1>
        <p className={styles.lead}>
          Browse by subject, search any title or author, and keep a bag of books to read next. Free classics included.
        </p>
        <button type="button" className={styles.cta} onClick={onBrowse}>
          Browse the shelves
        </button>
      </div>

      <div className={styles.art} aria-hidden="true">
        <span className={styles.disc} />
        {fan.length === 3
          ? fan.map((book, index) => (
              <img key={book.id} src={book.cover} alt="" className={`${styles.cover} ${styles[`c${index}`]}`} />
            ))
          : [0, 1, 2].map((index) => <span key={index} className={`${styles.cover} ${styles.placeholder} ${styles[`c${index}`]}`} />)}
      </div>
    </section>
  );
}
