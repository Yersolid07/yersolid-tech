import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { homePage, productPage, sitemap } from '../scripts/seo.ts';
import { PRODUCTS, findProduct } from '../src/data/products.ts';

const shell = readFileSync('index.html', 'utf8');

test('every product page has its own title, address, image and price data', () => {
  for (const product of PRODUCTS) {
    const page = productPage(shell, product);
    assert.match(page, new RegExp(`<link rel="canonical" href="https://shop\\.yersolid\\.web\\.id/p/${product.slug}/"`));
    assert.ok(page.includes(`/assets/covers/${product.gallery[0].id}.jpg`));
    const data = JSON.parse(/<script type="application\/ld\+json">(.*?)<\/script>/.exec(page)?.[1] ?? '');
    assert.equal(data.name, product.name);
    const prices = [data.offers].flat().map((o: { price: number }) => o.price);
    assert.deepEqual(prices, product.variants?.map((v) => v.price) ?? [product.price]);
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
  const product = findProduct('ai-prompt-trio');
  assert.ok(product);
  const page = productPage(shell, { ...product, name: 'A "quoted" </script><b>' });
  assert.ok(!page.includes('</script><b>'));
});

test('the home page lists every product without JavaScript', () => {
  const page = homePage(shell);
  for (const product of PRODUCTS) assert.ok(page.includes(`href="/p/${product.slug}/"`));
});

test('the sitemap lists home and every product once', () => {
  assert.equal(sitemap().match(/<loc>/g)?.length, PRODUCTS.length + 1);
});
