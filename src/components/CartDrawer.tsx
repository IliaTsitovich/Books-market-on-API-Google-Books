import { useState } from 'react';
import { useCart } from '../cart/CartContext';
import { formatAuthors, formatPrice } from '../lib/format';
import { Modal } from './Modal';
import styles from './CartDrawer.module.css';
import button from '../styles/button.module.css';

export function CartDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { items, totals, remove } = useCart();
  const [notice, setNotice] = useState(false);

  return (
    <Modal open={open} onClose={() => { setNotice(false); onClose(); }} label="Your bag" variant="drawer">
      <div className={styles.drawer}>
        <h2 className={styles.title}>Your bag</h2>

        {items.length === 0 ? (
          <div className={styles.empty}>
            <p className={styles.emptyTitle}>Your bag is empty</p>
            <p>Add a book you'd like to read next.</p>
          </div>
        ) : (
          <ul className={styles.list}>
            {items.map((item) => (
              <li key={item.id} className={styles.item}>
                {item.cover ? <img src={item.cover} alt="" className={styles.thumb} /> : <span className={styles.thumb} />}
                <div className={styles.itemText}>
                  <p className={styles.itemTitle}>{item.title}</p>
                  <p className={styles.itemAuthor}>{formatAuthors(item.authors)}</p>
                  <p className={styles.itemPrice}>{item.isFree ? 'Free' : item.price ? formatPrice(item.price) : ''}</p>
                </div>
                <button type="button" className={styles.remove} onClick={() => remove(item.id)} aria-label={`Remove ${item.title}`}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}

        {items.length > 0 && (
          <div className={styles.summary}>
            <div className={styles.total}>
              <span>Total</span>
              <span>{totals.length ? totals.map((total) => formatPrice(total)).join(' + ') : 'Free'}</span>
            </div>
            <button type="button" className={`${button.button} ${button.primary} ${button.block}`} onClick={() => setNotice(true)}>
              Checkout
            </button>
            {notice && (
              <p className={styles.notice} role="status">
                This is a demo shop, so there is no real checkout.
              </p>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
}
