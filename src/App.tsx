import { useRef, useState } from 'react';
import type { Book, BookSearch } from './api/types';
import { BooksApiError } from './api/googleBooks';
import { BookDialog } from './components/BookDialog';
import { BookGrid } from './components/BookGrid';
import { CartDrawer } from './components/CartDrawer';
import { CategoryChips } from './components/CategoryChips';
import { Collections } from './components/Collections';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { useBooks } from './hooks/useBooks';
import { useSearchParamsState } from './hooks/useSearchParamsState';
import { CATEGORIES, DEFAULT_SEARCH } from './lib/catalog';
import { formatCount } from './lib/format';
import styles from './App.module.css';

function resultsHeading(search: BookSearch): string {
  if (search.text) return `Results for “${search.text}”`;
  if (search.freeOnly) return 'Free classics';
  return CATEGORIES.find((c) => c.subject === search.subject)?.label ?? 'All subjects';
}

export default function App() {
  const [search, setSearch] = useSearchParamsState();
  const [openBook, setOpenBook] = useState<Book | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const resultsRef = useRef<HTMLElement>(null);
  const books = useBooks(search);

  function go(next: BookSearch) {
    setSearch(next);
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  const showIntro = !search.text && !search.freeOnly;

  return (
    <>
      <a href="#results" className={styles.skip}>
        Skip to books
      </a>
      <Header
        searchText={search.text}
        onSearch={(text) => go({ text, subject: text ? '' : DEFAULT_SEARCH.subject })}
        onHome={() => {
          setSearch(DEFAULT_SEARCH);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        {showIntro && (
          <>
            <Hero covers={books.books} onBrowse={() => resultsRef.current?.scrollIntoView({ behavior: 'smooth' })} />
            <Collections onPick={go} />
          </>
        )}

        <section id="results" ref={resultsRef} className={`container ${styles.results}`} aria-labelledby="results-title">
          <div className={styles.resultsHead}>
            <h2 id="results-title" className={styles.resultsTitle}>
              {resultsHeading(search)}
            </h2>
            <p className={styles.count} aria-live="polite">
              {books.isSuccess && books.totalItems > 0 ? `${formatCount(books.totalItems)} books` : ''}
            </p>
          </div>

          <CategoryChips
            active={search.freeOnly ? '-' : search.subject}
            onSelect={(subject) => go({ text: search.text, subject })}
          />

          <div className={styles.grid}>
            <BookGrid
              books={books.books}
              isLoading={books.isPending}
              isError={books.isError}
              errorMessage={books.error instanceof BooksApiError ? books.error.message : undefined}
              hasMore={Boolean(books.hasNextPage)}
              isLoadingMore={books.isFetchingNextPage}
              onLoadMore={() => void books.fetchNextPage()}
              onRetry={() => void books.refetch()}
              onOpen={setOpenBook}
            />
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className="container">
          <p>
            Bookshop is a demo project by{' '}
            <a href="https://github.com/IliaTsitovich" target="_blank" rel="noreferrer">
              Ilia Tsitovich
            </a>
            . Book data and covers from the Google Books API.
          </p>
        </div>
      </footer>

      <BookDialog book={openBook} onClose={() => setOpenBook(null)} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
