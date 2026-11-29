import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { CartProvider } from './cart/CartContext';
import { PAGE_SIZE } from './api/googleBooks';
import { forSale, page, volume } from './test/fixtures';

const fetchMock = vi.fn();

function respond(body: unknown, status = 200) {
  return Promise.resolve(new Response(JSON.stringify(body), { status }));
}

function requestedQuery(call = fetchMock.mock.calls.length - 1) {
  return new URL(fetchMock.mock.calls[call]![0] as string).searchParams;
}

function renderApp() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={client}>
      <CartProvider>
        <App />
      </CartProvider>
    </QueryClientProvider>
  );
}

const results = () => screen.getByRole('region', { name: /fiction|results|subjects|classics/i });

beforeEach(() => {
  vi.stubGlobal('fetch', fetchMock);
  fetchMock.mockImplementation(() =>
    respond(page([volume('1', { title: 'Frankenstein' }, forSale(19.99)), volume('2', { title: 'Dracula' })], 2))
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
  fetchMock.mockReset();
});

describe('App', () => {
  it('shows fiction books on first load', async () => {
    renderApp();
    expect(await within(results()).findByRole('button', { name: 'Frankenstein' })).toBeInTheDocument();
    expect(requestedQuery().get('q')).toBe('subject:fiction');
    expect(screen.getByText('2 books')).toBeInTheDocument();
  });

  it('searches and keeps the search in the URL', async () => {
    const user = userEvent.setup();
    renderApp();
    await screen.findByRole('button', { name: 'Frankenstein' });

    await user.type(screen.getByRole('searchbox', { name: 'Search books' }), 'dune');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    expect(await screen.findByRole('heading', { name: 'Results for “dune”' })).toBeInTheDocument();
    expect(requestedQuery().get('q')).toBe('dune');
    expect(window.location.search).toContain('q=dune');
  });

  it('filters by subject', async () => {
    const user = userEvent.setup();
    renderApp();
    await screen.findByRole('button', { name: 'Frankenstein' });

    await user.click(screen.getByRole('button', { name: 'Science' }));

    await waitFor(() => expect(requestedQuery().get('q')).toBe('subject:science'));
    expect(screen.getByRole('button', { name: 'Science' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('adds a book to the bag and shows the total', async () => {
    const user = userEvent.setup();
    renderApp();
    await screen.findByRole('button', { name: 'Frankenstein' });

    await user.click(screen.getByRole('button', { name: 'Add Frankenstein to bag' }));
    expect(screen.getByRole('button', { name: 'Bag, 1 book' })).toBeInTheDocument();
    expect(screen.getAllByText('In your bag').length).toBeGreaterThan(0);

    await user.click(screen.getByRole('button', { name: 'Bag, 1 book' }));
    const bag = screen.getByRole('dialog', { name: 'Your bag' });
    expect(within(bag).getAllByText(/PLN\s19\.99/)[0]).toBeInTheDocument();

    await user.click(within(bag).getByRole('button', { name: 'Remove Frankenstein' }));
    expect(within(bag).getByText('Your bag is empty')).toBeInTheDocument();
  });

  it('offers a preview link for books that are not sold', async () => {
    renderApp();
    await screen.findByRole('button', { name: 'Dracula' });
    expect(screen.queryByRole('button', { name: 'Add Dracula to bag' })).not.toBeInTheDocument();
    expect(screen.getAllByText('Not sold here').length).toBeGreaterThan(0);
    expect(screen.getByRole('link', { name: /preview dracula on google books/i })).toHaveAttribute('target', '_blank');
  });

  it('opens book details', async () => {
    const user = userEvent.setup();
    renderApp();
    await user.click(await screen.findByRole('button', { name: 'Frankenstein' }));
    const dialog = screen.getByRole('dialog', { name: 'Frankenstein' });
    expect(within(dialog).getByRole('heading', { name: 'Frankenstein' })).toBeInTheDocument();
  });

  it('loads more books', async () => {
    const user = userEvent.setup();
    const firstPage = Array.from({ length: PAGE_SIZE }, (_, i) => volume(`p1-${i}`));
    fetchMock
      .mockImplementationOnce(() => respond(page(firstPage, 30)))
      .mockImplementationOnce(() => respond(page([volume('p2-0', { title: 'Second page book' })], 30)));
    renderApp();

    await user.click(await screen.findByRole('button', { name: 'Show more books' }));

    expect(await screen.findByRole('button', { name: 'Second page book' })).toBeInTheDocument();
    expect(requestedQuery().get('startIndex')).toBe(String(PAGE_SIZE));
    expect(screen.queryByRole('button', { name: 'Show more books' })).not.toBeInTheDocument();
  });

  it('shows an error with a retry', async () => {
    const user = userEvent.setup();
    fetchMock.mockImplementationOnce(() => respond({}, 500));
    renderApp();

    expect(await screen.findByRole('alert')).toHaveTextContent('Books could not be loaded.');
    await user.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByRole('button', { name: 'Frankenstein' })).toBeInTheDocument();
  });
});
