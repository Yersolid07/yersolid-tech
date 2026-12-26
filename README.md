# Yersolid Studio shop

The storefront at `https://shop.yersolid.web.id`: React, TypeScript, Vite and Tailwind, in English and Indonesian. It builds to static files. Payment and delivery happen on Gumroad.

## Commands

Node.js 22.18 or newer (the tests run TypeScript directly).

```bash
npm install
npm run dev
npm test
npm run build
```

## Where things are

| What | File |
|---|---|
| Products, prices, links | `src/data/products.ts` |
| All other text, EN and ID | `src/data/copy.ts` |
| Gumroad links and campaign tracking | `src/data/catalog.ts` |
| Page titles, link previews, sitemap | `index.html`, `scripts/seo.ts` |
| Client Feedback Kit demo | `public/client-feedback-kit/` |

A product needs `cover.id` in `public/assets/img` at 480, 800 and full width (WebP), and in `public/assets/covers` as JPEG for link previews. Only list products that are published on Gumroad. A closed Gumroad page still answers 200, so look at the page, not the status.

Buy links keep the `utm_*` values a visitor arrived with. Without them, the sale is credited to `utm_source=shop`.

The demo is a copy of the one in the kit. Replace both files in `public/client-feedback-kit/` when the kit changes.

## The earlier shop

The ten-product shop with the license section and Studio 3D is at the tag `shop-ten-products`. `docs/ARCHITECTURE.md` describes that version.

```bash
git switch -c restore-shop shop-ten-products
```

## Deploy

nginx serves `/www/wwwroot/shop.yersolid.web.id` on the VPS. Keep a copy of the live folder, then replace it with `dist/`. The nginx site also redirects the removed `/p/` addresses to the home page.
