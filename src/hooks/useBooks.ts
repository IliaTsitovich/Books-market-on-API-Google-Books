import { useInfiniteQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { fetchBooks } from '../api/googleBooks';
import type { Book, BookSearch } from '../api/types';

export function useBooks(search: BookSearch) {
  const query = useInfiniteQuery({
    queryKey: ['books', search.text.trim().toLowerCase(), search.subject, Boolean(search.freeOnly)],
    queryFn: ({ pageParam, signal }) => fetchBooks(search, pageParam, signal),
    initialPageParam: 0,
    getNextPageParam: (last) => last.nextStartIndex ?? undefined,
    staleTime: 5 * 60_000,
  });

  // Google sometimes repeats a volume on the next page; keep the first one so React keys stay unique.
  const books = useMemo(() => {
    const seen = new Set<string>();
    const unique: Book[] = [];
    for (const page of query.data?.pages ?? []) {
      for (const book of page.books) {
        if (seen.has(book.id)) continue;
        seen.add(book.id);
        unique.push(book);
      }
    }
    return unique;
  }, [query.data]);

  return { ...query, books, totalItems: query.data?.pages[0]?.totalItems ?? 0 };
}
