import type { CSSProperties } from 'react';
import styles from './Rating.module.css';

export function Rating({ value, count }: { value: number; count?: number }) {
  const percent = Math.max(0, Math.min(100, (value / 5) * 100));
  return (
    <span className={styles.rating}>
      <span className={styles.stars} style={{ '--fill': `${percent}%` } as CSSProperties} aria-hidden="true">
        ★★★★★
      </span>
      <span className="visually-hidden">Rated {value} out of 5</span>
      {count ? <span className={styles.count} aria-hidden="true">({count})</span> : null}
    </span>
  );
}
