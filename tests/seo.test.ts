import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { aboutPage, homePage, notFoundPage, productPage, sitemap } from '../scripts/seo.ts';
import { ABOUT, splitLinks } from '../src/data/about.ts';
import { GUIDES } from '../src/data/guides.ts';
import { LISTED_PRODUCTS, PRODUCTS, findProduct } from '../src/data/products.ts';

const shell = readFileSync('index.html', 'utf8');

test('every product page has its own title, address, image and price data', () => {
  for (const product of PRODUCTS) {
    const page = productPage(shell, product);
    assert.match(page, new RegExp(`<link rel="canonical" href="https://shop\\.yersolid\\.web\\.id/p/${product.slug}/"`));
    assert.ok(page.includes(`/assets/covers/${product.cover.id}.jpg`));
    const data = JSON.parse(/<script type="application\/ld\+json">(.*?)<\/script>/.exec(page)?.[1] ?? '');
    assert.equal(data.name, product.name.en);
    assert.equal(data.offers.price, product.price);
  }
});

test('link previews on every network show the product, not the shop', () => {
  const content = (page: string, key: string) =>
    new RegExp(`<meta\\s+(?:name|property)="${key}"\\s+content="([^"]*)"`).exec(page)?.[1];
  for (const product of PRODUCTS) {
    const page = productPage(shell, product);
    for (const field of ['title', 'description']) {
      assert.ok(content(page, `og:${field}`));
      assert.equal(content(page, `twitter:${field}`), content(page, `og:${field}`));
    }
    assert.ok(content(page, 'twitter:title')?.includes('| Yersolid Studio'));
  }
});

test('text with markup characters cannot break the page', () => {
  const product = findProduct('client-feedback-kit');
  assert.ok(product);
  const page = productPage(shell, { ...product, name: { en: 'A "quoted" </script><b>', id: '' } });
  assert.ok(!page.includes('</script><b>'));
});

test('the home page and sitemap list what is on sale and leave out unlisted products', () => {
  const page = homePage(shell);
  for (const product of PRODUCTS) {
    const listed = LISTED_PRODUCTS.includes(product);
    assert.equal(page.includes(`href="/p/${product.slug}/"`), listed, product.slug);
    assert.equal(sitemap().includes(`/p/${product.slug}/`), listed, product.slug);
    assert.equal(productPage(shell, product).includes('content="noindex'), !listed, product.slug);
  }
});

test('the sitemap lists every public page once', () => {
  const urls = [...sitemap().matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  assert.equal(new Set(urls).size, urls.length);
  assert.equal(urls.length, 1 + LISTED_PRODUCTS.length + 2 + GUIDES.length);
});

test('the about page can be read without JavaScript, and its shop links work', () => {
  const page = aboutPage(shell);
  assert.match(page, /<link rel="canonical" href="https:\/\/shop\.yersolid\.web\.id\/about\/"/);
  for (const section of ABOUT.en.sections) assert.ok(page.includes(`<h2>${section.heading}</h2>`));
  for (const about of Object.values(ABOUT)) {
    for (const { href } of about.sections.flatMap((s) => s.paragraphs).flatMap(splitLinks)) {
      if (!href?.startsWith('/')) continue;
      const slug = /^\/p\/(.+)\/$/.exec(href)?.[1];
      assert.ok(slug ? findProduct(slug) : existsSync(`public${href}index.html`), href);
    }
  }
});

test('prices on the about page match the products', () => {
  for (const about of Object.values(ABOUT)) {
    for (const product of LISTED_PRODUCTS) {
      assert.ok(about.sections[0].paragraphs.some((p) => p.includes(`/p/${product.slug}/), $${product.price}.`)));
    }
  }
});

test('the not-found page stays out of search results', () => {
  const page = notFoundPage(shell);
  assert.ok(page.includes('content="noindex'));
  assert.doesNotMatch(page, /rel="canonical"/);
});
