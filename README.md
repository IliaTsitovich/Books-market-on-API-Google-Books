# Books Market

A responsive bookstore storefront built on the Google Books API, without a framework: plain JavaScript, SCSS and Webpack.

[![Live demo](https://img.shields.io/badge/%E2%96%B6%20Live%20demo-2ea44f?style=for-the-badge)](https://iliatsitovich.github.io/Books-market-on-API-Google-Books/)

![Book catalog with categories](docs/images/catalog.png)

## Features

- **Catalog by category.** 16 subjects from Art & Fashion to Travel & Maps, loaded from the Google Books API.
- **Load more.** Books arrive six at a time with `startIndex` pagination.
- **Cart.** "Buy now" adds a book to the cart; the cart is kept in `localStorage`, so it survives a page reload.
- **Hero slider.** Hand-written slider with dots and autoplay.
- **Responsive layout.** Separate styles for the header, slider and catalog on tablets and phones, with a burger menu.

## Tech stack

`JavaScript (ES6+)` `Fetch API` `SCSS` `Webpack 5` `Babel` `GitHub Pages`

## Getting started

```bash
npm install
npm run start        # dev server on http://localhost:3000
npm run build-prod   # production build to dist/
```
