import { useId, useState, type FormEvent } from 'react';
import { Icon } from './Icon';
import styles from './SearchForm.module.css';

interface Props {
  value: string;
  onSearch: (text: string) => void;
}

export function SearchForm({ value, onSearch }: Props) {
  const id = useId();
  // The parent remounts this form with key={value}, so outside changes (back button, a collection) reset the field.
  const [text, setText] = useState(value);

  function submit(event: FormEvent) {
    event.preventDefault();
    onSearch(text.trim());
  }

  return (
    <form role="search" className={styles.form} onSubmit={submit}>
      <label htmlFor={id} className="visually-hidden">
        Search books
      </label>
      <span className={styles.icon}>
        <Icon name="search" />
      </span>
      <input
        id={id}
        type="search"
        className={styles.input}
        placeholder="Search books or authors"
        value={text}
        onChange={(event) => setText(event.target.value)}
        enterKeyHint="search"
        autoComplete="off"
      />
      <button type="submit" className={styles.submit}>
        Search
      </button>
    </form>
  );
}
