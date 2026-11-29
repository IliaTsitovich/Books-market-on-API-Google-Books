import type { Book } from '../api/types';
import { useCart } from '../cart/CartContext';
import { Icon } from './Icon';
import button from '../styles/button.module.css';

export function BuyButton({ book, block = false }: { book: Book; block?: boolean }) {
  const { has, add } = useCart();
  const blockClass = block ? button.block : '';

  if (!book.canBuy) {
    return book.link ? (
      <a
        className={`${button.button} ${button.secondary} ${blockClass}`}
        href={book.link}
        target="_blank"
        rel="noreferrer"
        aria-label={`Preview ${book.title} on Google Books (opens in a new tab)`}
      >
        Preview <Icon name="external" size={16} />
      </a>
    ) : null;
  }

  if (has(book.id)) {
    return (
      <span className={`${button.button} ${button.added} ${blockClass}`} role="status">
        <Icon name="check" size={18} /> In your bag
      </span>
    );
  }

  return (
    <button
      type="button"
      className={`${button.button} ${button.primary} ${blockClass}`}
      onClick={() => add(book)}
      aria-label={`Add ${book.title} to bag`}
    >
      Add to bag
    </button>
  );
}
