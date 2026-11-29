# Bookshop

A bookstore front end on the Google Books API: search any title or author, browse by subject, open a book for details and keep a bag of books to read next.

[![Live demo](https://img.shields.io/badge/%E2%96%B6%20Live%20demo-2ea44f?style=for-the-badge)](https://iliatsitovich.github.io/Books-market-on-API-Google-Books/)

![Home page with a fan of book covers and collections](docs/images/home.png)

![Search results in a responsive grid](docs/images/results.png)

## Features

- **Search and subjects.** One search box in the sticky header; 12 subject chips that scroll sideways on phones. The search lives in the URL (`?q=dune&subject=science`), so results can be shared and the back button works.
- **Collections.** Three curated entry points, including free classics (`filter=free-ebooks`).
- **Book details.** A native `<dialog>` with the cover, rating, year, pages and description.
- **Bag.** Add books for sale or free books; the bag sums prices per currency, survives a reload (`localStorage`) and stays in sync across tabs. Books that are not sold get a Preview link to Google Books instead of a dead button.
- **Every state handled.** Skeleton loading, empty results, an error with a retry, "Show more" paging, broken covers fall back to a typeset cover.
- **Accessible and responsive.** Semantic HTML, keyboard and screen-reader friendly controls, 44px touch targets, `prefers-reduced-motion`, works from 320px phones up.

## UX decisions

| Principle | Applied as |
|---|---|
| Hick's law | One search box instead of several menus; 12 subjects instead of 16; dead links removed |
| Fitts's law | Full-width action buttons on cards, 44px tap targets, the bag always in the top corner |
| Jakob's law | Store conventions: logo goes home, search in the header, bag with a counter and a drawer |
| Law of proximity | Price and action sit together under each book; title and author grouped above |

## Tech stack

`React 19` `TypeScript (strict)` `Vite` `TanStack Query` `CSS Modules` `Vitest` `React Testing Library` `GitHub Actions`

- **Data:** `useInfiniteQuery` with request cancellation, caching and de-duplication of repeated volumes across pages.
- **State:** the bag is a `useReducer` + Context store persisted to `localStorage`.
- **Design system:** colour, type scale (1.25), spacing (4px grid) and radius tokens in `src/styles/tokens.css`; Fraunces for headings, Inter for UI.
- **Tests:** API mapping, cart logic, URL state and app flows (search, subjects, bag, details, paging, errors) with a mocked `fetch`.
- **CI/CD:** lint, type check, tests and build on every push and pull request; `main` deploys to GitHub Pages.

## Getting started

Requires Node.js 20.19+.

```bash
cp .env.example .env.local   # add a Google Books API key
npm install
npm run dev                  # http://localhost:5173/Books-market-on-API-Google-Books/
npm test
npm run build
```

The API key is a browser key, so it ends up in the bundle: restrict it to your site's HTTP referrer in Google Cloud Console. In CI it comes from the `GOOGLE_BOOKS_API_KEY` repository secret.
