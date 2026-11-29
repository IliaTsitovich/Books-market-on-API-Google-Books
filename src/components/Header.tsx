import { useCart } from '../cart/CartContext';
import { Icon } from './Icon';
import { SearchForm } from './SearchForm';
import styles from './Header.module.css';

interface Props {
  searchText: string;
  onSearch: (text: string) => void;
  onHome: () => void;
  onOpenCart: () => void;
}

export function Header({ searchText, onSearch, onHome, onOpenCart }: Props) {
  const { items } = useCart();
  const count = items.length;

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a
          href={import.meta.env.BASE_URL}
          className={styles.logo}
          onClick={(event) => {
            event.preventDefault();
            onHome();
          }}
        >
          <span className={styles.mark} aria-hidden="true">
            <Icon name="book" size={18} />
          </span>
          Bookshop
        </a>

        <div className={styles.search}>
          <SearchForm key={searchText} value={searchText} onSearch={onSearch} />
        </div>

        <button type="button" className={styles.cart} onClick={onOpenCart} aria-label={`Bag, ${count} ${count === 1 ? 'book' : 'books'}`}>
          <Icon name="bag" size={22} />
          <span className={styles.cartLabel}>Bag</span>
          {count > 0 && (
            <span className={styles.badge} aria-hidden="true">
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
