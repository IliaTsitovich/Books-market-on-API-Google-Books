import { CATEGORIES } from '../lib/catalog';
import styles from './CategoryChips.module.css';

interface Props {
  active: string;
  onSelect: (subject: string) => void;
}

export function CategoryChips({ active, onSelect }: Props) {
  return (
    <nav aria-label="Subjects" className={styles.wrap}>
      <ul className={styles.list}>
        <li>
          <button type="button" className={styles.chip} aria-pressed={active === ''} onClick={() => onSelect('')}>
            All subjects
          </button>
        </li>
        {CATEGORIES.map((category) => (
          <li key={category.subject}>
            <button
              type="button"
              className={styles.chip}
              aria-pressed={active === category.subject}
              onClick={() => onSelect(category.subject)}
            >
              {category.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
