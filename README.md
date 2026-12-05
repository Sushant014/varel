# VAREL storefront preview

A responsive React storefront concept for VAREL, built with Vite. The preview includes the homepage and brand system, product/category browsing, search and sorting, product detail pages, a local-persisted sample basket, checkout setup messaging, story/sourcing/product-information pages, gifting and wholesale enquiries, contact, FAQs, account/tracking placeholders, and draft legal-information pages.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`; run focused catalog/cart tests with `npm test`.

## Store data and launch configuration

- `src/catalog.js` contains clearly marked editable sample catalogue data, empty per-product Indian food/packaging disclosure fields, and editable business/service configuration fields.
- `.env.example` lists integration settings that still need to be supplied. Never expose payment secrets or other server credentials in frontend `VITE_*` variables.
- `public/robots.txt` and `public/sitemap.xml` are placeholders; configure a verified production domain and absolute sitemap URLs before launch.

This repository contains no backend, payment gateway, database, authentication provider, fulfillment integration, business identity, verified product labels, or support contacts. The basket is a browser-local preview only; checkout does not collect personal/card details or create orders. Account, order tracking, inquiries and admin are explicitly unavailable until real secured services and business information are configured. All products, weights, images and prices are sample data, not for sale.