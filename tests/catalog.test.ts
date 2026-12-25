import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import {
  buyAction,
  checkoutUrl,
  countByCategory,
  filterProducts,
  formatPrice,
  productPath,
  slugFromPath,
} from '../src/data/catalog.ts';
import { PRODUCTS, findProduct } from '../src/data/products.ts';
import { COPY } from '../src/data/copy.ts';

const slugs = (list: { slug: string }[]) => list.map((p) => p.slug);

test('paid products never offer a free download', () => {
  for (const product of PRODUCTS.filter((p) => p.price > 0)) {
    for (const lang of ['en', 'id'] as const) {
      const action = buyAction(product, lang);
      assert.equal(action.kind, 'buy', product.slug);
      assert.match(action.label, new RegExp(`\\$${product.price}\\b`), product.slug);
    }
  }
});

test('free products never show a price to pay', () => {
  for (const product of PRODUCTS.filter((p) => p.price === 0)) {
    const action = buyAction(product, 'en');
    assert.equal(action.kind, 'free');
    assert.doesNotMatch(action.label, /\$/);
  }
});

test('license choice reaches Gumroad through the option parameter', () => {
  const notion = findProduct('notion-life-os');
  assert.ok(notion?.variants);
  const commercial = notion.variants.find((v) => v.id === 'commercial');
  assert.ok(commercial);
  assert.equal(
    checkoutUrl(notion, 'commercial'),
    `https://yersolid.gumroad.com/l/notion-life-os?option=${encodeURIComponent(commercial.optionId)}`
  );
  assert.match(buyAction(notion, 'en', 'commercial').label, /\$29/);
});

test('a product without licenses links to its plain page', () => {
  const planner = findProduct('digital-product-planner');
  assert.ok(planner);
  assert.equal(checkoutUrl(planner), 'https://yersolid.gumroad.com/l/digital-product-planner');
});

test('AI filter lists every prompt product and nothing else', () => {
  assert.deepEqual(slugs(filterProducts('ai', '')).sort(), [
    'ai-prompt-systems',
    'ai-prompt-trio',
    'free-ai-prompts',
  ]);
});

test('no filter in the interface is empty', () => {
  for (const lang of ['en', 'id'] as const) {
    for (const filter of COPY[lang].collection.filters) {
      assert.ok(countByCategory(filter.key) > 0, filter.key);
    }
  }
});

test('search ignores case and extra spaces, and matches both languages', () => {
  assert.equal(filterProducts('all', '  NOTION life ')[0].slug, 'notion-life-os');
  assert.ok(slugs(filterProducts('all', 'anggaran')).includes('finance-sheets-suite'));
  assert.ok(slugs(filterProducts('all', 'budget')).includes('finance-sheets-suite'));
  assert.deepEqual(filterProducts('all', 'zzz-tidak-ada'), []);
});

test('search and category narrow together', () => {
  assert.deepEqual(slugs(filterProducts('free', 'prompt')), ['free-ai-prompts']);
});

test('product addresses round-trip and reject anything else', () => {
  for (const product of PRODUCTS) {
    assert.equal(slugFromPath(productPath(product.slug)), product.slug);
  }
  assert.equal(slugFromPath('/p/notion-life-os'), 'notion-life-os');
  assert.equal(slugFromPath('/'), null);
  assert.equal(slugFromPath('/p/'), null);
  assert.equal(slugFromPath('/p/../etc'), null);
  assert.equal(findProduct('tidak-ada'), null);
});

test('prices read naturally', () => {
  assert.equal(formatPrice(0, 'en'), 'Free');
  assert.equal(formatPrice(0, 'id'), 'Gratis');
  assert.equal(formatPrice(55, 'id'), '$55');
});

test('the Vault never promises AI prompt products', () => {
  const vault = findProduct('all-access-mega-vault');
  assert.ok(vault);
  assert.match(vault.desc.en, /AI prompt products are sold separately/);
  assert.match(vault.desc.id, /Produk prompt AI dijual terpisah/);
  for (const lang of ['en', 'id'] as const) {
    assert.doesNotMatch(JSON.stringify(COPY[lang]), /Launch Kit|Kit Peluncuran|every AI prompt|seluruh rilis/i);
  }
});

test('vault comparison matches the four Commercial prices', () => {
  const vault = findProduct('all-access-mega-vault');
  const total = PRODUCTS.flatMap((p) => p.variants ?? [])
    .filter((v) => v.id === 'commercial')
    .reduce((sum, v) => sum + v.price, 0);
  assert.equal(vault?.comparePrice, total);
});

test('every image used by the catalog exists in each size', () => {
  for (const product of PRODUCTS) {
    for (const image of product.gallery) {
      for (const width of [480, 800, image.width]) {
        const file = `public/assets/img/${image.id}-${width}.webp`;
        assert.ok(existsSync(file), file);
      }
    }
    assert.ok(existsSync(`public/assets/covers/${product.gallery[0].id}.jpg`), product.slug);
  }
});
