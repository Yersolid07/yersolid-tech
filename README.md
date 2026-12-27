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
| About and contact page, EN and ID | `src/data/about.ts` |
| Guide links in the footer and sitemap | `src/data/guides.ts` |
| Page titles, link previews, sitemap | `index.html`, `scripts/seo.ts` |
| Client Feedback Kit demo | `public/client-feedback-kit/` |

A product needs `cover.id` in `public/assets/img` at 480, 800 and full width (WebP), and in `public/assets/covers` as JPEG for link previews. Only list products that are published on Gumroad. A closed Gumroad page still answers 200, so look at the page, not the status.

A product with `unlisted: true` keeps its address for old links but is left out of the shop, the sitemap and search results. The free prompts are unlisted.

The about page states the refund period, license and privacy terms. Change it whenever Gumroad or the shop changes, for example before adding analytics.

Buy links keep the `utm_*` values a visitor arrived with. Without them, the sale is credited to `utm_source=shop`.

The retro template pack's cover, thumbnail and video live in `public/media/retro-poster-templates/`. Gumroad copies them from there, and nginx lets only `https://gumroad.com` read that folder across origins. After changing them, run `scripts/retro-images.sh` to rebuild the shop's own sizes. Never put the paid ZIP or the Canva links in this repository.

The demo is a copy of the one in the kit. Replace the files in `public/client-feedback-kit/` when the kit changes.

## Pinterest

`pinterest/pins.json` lists five boards, each with its own feed: `/feeds/website-layouts.xml`, `web-design-clients.xml`, `retro-posters.xml`, `event-flyers.xml` and `cafe-menus.xml`. Pinterest publishes new items by itself from the feeds connected to it. The guides in `public/guides/`, the images in `public/pins/` and the feed script in `pinterest/` belong together.

On the VPS, root's crontab runs `/opt/hermes/shop-pinterest/feed.py` daily at 06:10 WITA (05:10 server time). A pin joins its feed on its date. After changing `pinterest/pins.json`, copy it to `/opt/hermes/shop-pinterest/` too.

- Never change the `id` of a published pin: Pinterest would publish it again.
- Images are cached for a year, so a changed image needs a new `id` and file name.
- Keep the `p:domain_verify` tag in `index.html`, or Pinterest may drop the domain claim.

## The earlier shop

The ten-product shop with the license section and Studio 3D is at the tag `shop-ten-products`. `docs/ARCHITECTURE.md` describes that version.

```bash
git switch -c restore-shop shop-ten-products
```

## Deploy

nginx serves `/www/wwwroot/shop.yersolid.web.id` on the VPS. After `npm run build`, send `dist/` as a tar to `scripts/deploy-remote.sh`, run there as root. It backs up the live folder, swaps in the new one and keeps the generated `feeds/`. Copying `dist/` over by hand would drop the feeds. Every page is a real file, so nginx should answer unknown addresses with `404.html` and status 404, not with the home page. The nginx site also redirects the removed `/p/` addresses to the home page.
