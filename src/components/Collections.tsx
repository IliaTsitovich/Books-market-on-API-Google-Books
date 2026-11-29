import type { BookSearch } from '../api/types';
import { COLLECTIONS } from '../lib/catalog';
import { Icon } from './Icon';
import entrepreneurs from '../assets/collection-entrepreneurs.png';
import cozy from '../assets/collection-cozy.png';
import styles from './Collections.module.css';

const ART: Record<string, string | undefined> = { entrepreneurs, cozy };

export function Collections({ onPick }: { onPick: (search: BookSearch) => void }) {
  return (
    <section className="container" aria-labelledby="collections-title">
      <h2 id="collections-title" className={styles.heading}>
        Collections
      </h2>
      <ul className={styles.list}>
        {COLLECTIONS.map((collection) => {
          const art = ART[collection.id];
          return (
            <li key={collection.id}>
              <button
                type="button"
                className={`${styles.card} ${styles[collection.tone]}`}
                onClick={() => onPick(collection.search)}
              >
                {art && <img src={art} alt="" className={styles.art} loading="lazy" />}
                <span className={styles.text}>
                  <span className={styles.eyebrow}>{collection.eyebrow}</span>
                  <span className={styles.title}>{collection.title}</span>
                  <span className={styles.more}>
                    Explore <Icon name="arrow" size={16} />
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
