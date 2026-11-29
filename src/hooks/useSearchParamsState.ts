import { useCallback, useEffect, useState } from 'react';
import type { BookSearch } from '../api/types';
import { DEFAULT_SEARCH } from '../lib/catalog';

export function readSearch(params: URLSearchParams): BookSearch {
  return {
    text: params.get('q') ?? DEFAULT_SEARCH.text,
    subject: params.get('subject') ?? DEFAULT_SEARCH.subject,
    freeOnly: params.get('free') === '1',
  };
}

export function writeSearch(search: BookSearch): string {
  const params = new URLSearchParams();
  if (search.text) params.set('q', search.text);
  if (search.subject !== DEFAULT_SEARCH.subject) params.set('subject', search.subject);
  if (search.freeOnly) params.set('free', '1');
  const query = params.toString();
  return query ? `?${query}` : window.location.pathname;
}

/** Search state lives in the URL, so results can be shared and the back button works. */
export function useSearchParamsState(): [BookSearch, (next: BookSearch) => void] {
  const [search, setSearch] = useState(() => readSearch(new URLSearchParams(window.location.search)));

  useEffect(() => {
    const onPop = () => setSearch(readSearch(new URLSearchParams(window.location.search)));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const update = useCallback((next: BookSearch) => {
    window.history.pushState(null, '', writeSearch(next));
    setSearch(next);
  }, []);

  return [search, update];
}
