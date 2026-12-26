import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { buyLabel, checkoutUrl, demoLink, formatPrice, imageUrl, imageWidths, productPath, slugFromPath } from '../src/data/catalog.ts';
import { COPY } from '../src/data/copy.ts';
import { KIT_SLUG, PRODUCTS, RETRO_SLUG, findProduct } from '../src/data/products.ts';

const kit = findProduct(KIT_SLUG);
assert.ok(kit);
const retro = findProduct(RETRO_SLUG);
assert.ok(retro);

test('paid products show their price and free products never do', () => {
  for (const product of PRODUCTS) {
    for (const lang of ['en', 'id'] as const) {
      const label = buyLabel(product, lang);
      if (product.price > 0) assert.ok(label.includes(`$${product.price}`), product.slug);
      else assert.doesNotMatch(label, /\$/);
    }
  }
});

test('a visitor without a campaign is credited to the shop', () => {
  assert.equal(
    checkoutUrl(kit),
    'https://yersolid.gumroad.com/l/client-feedback-kit?utm_source=shop&utm_medium=site&utm_campaign=kit-launch'
  );
});

test('the retro templates lead the shop and have their own campaign', () => {
  assert.equal(PRODUCTS[0], retro);
  assert.equal(
    checkoutUrl(retro),
    'https://yersolid.gumroad.com/l/retro-poster-templates?utm_source=shop&utm_medium=site&utm_campaign=retro-launch'
  );
});

test('the campaign a visitor arrived with reaches Gumroad, and nothing else does', () => {
  const url = new URL(checkoutUrl(kit, '?utm_source=threads&utm_medium=social&utm_content=post-072&email=a%40b.c'));
  assert.equal(url.origin + url.pathname, kit.href);
  assert.deepEqual(Object.fromEntries(url.searchParams), {
    utm_source: 'threads',
    utm_medium: 'social',
    utm_content: 'post-072',
  });
});

test('the demo link carries the campaign only when there is one', () => {
  assert.equal(demoLink('/demo/'), '/demo/');
  assert.equal(demoLink('/demo/', '?lang=id'), '/demo/');
  assert.equal(demoLink('/demo/', '?utm_source=threads&utm_content=post-072&x=1'), '/demo/?utm_source=threads&utm_content=post-072');
});

test('product addresses round-trip, and odd paths are ignored', () => {
  for (const product of PRODUCTS) assert.equal(slugFromPath(productPath(product.slug)), product.slug);
  assert.equal(slugFromPath('/'), null);
  assert.equal(slugFromPath('/p/'), null);
  assert.equal(slugFromPath('/p/../etc'), null);
  assert.equal(findProduct('tidak-ada'), null);
});

test('prices read naturally', () => {
  assert.equal(formatPrice(0, 'en'), 'Free');
  assert.equal(formatPrice(0, 'id'), 'Gratis');
  assert.equal(formatPrice(29, 'id'), '$29');
});

test('the hero button and the lead product agree on the price', () => {
  for (const lang of ['en', 'id'] as const) assert.ok(COPY[lang].hero.primary.includes(`$${retro.price}`));
});

test('every file the shop points to exists', () => {
  for (const product of PRODUCTS) {
    const { cover, card, video, demoUrl } = product;
    const files = [cover, ...(card ? [card] : [])].flatMap((image) =>
      imageWidths(image).map((width) => imageUrl(image, width).slice(1))
    );
    files.push(`assets/covers/${cover.id}.jpg`);
    if (video) files.push(video.slice(1));
    if (demoUrl) files.push(`${demoUrl.slice(1)}index.html`);
    for (const file of files) assert.ok(existsSync(`public/${file}`), file);
  }
});

test('the demo loads the widget that ships next to it', () => {
  assert.match(readFileSync('public/client-feedback-kit/demo/index.html', 'utf8'), /src="\.\.\/widget\/feedback\.js"/);
  assert.ok(existsSync('public/client-feedback-kit/widget/feedback.js'));
});
