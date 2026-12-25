import { productPath } from '../src/data/catalog.ts';
import { PRODUCTS, SITE_URL, STORE_URL, type ProductItem } from '../src/data/products.ts';

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const jsonLd = (data: object) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

const priceText = (product: ProductItem) => (product.price === 0 ? 'Free' : `$${product.price}`);

export const productUrl = (product: ProductItem) => SITE_URL + productPath(product.slug);
/** Link previews on several networks still reject WebP, so the original JPEG covers stay in use here. */
const shareImage = (product: ProductItem) => `${SITE_URL}/assets/covers/${product.gallery[0].id}.jpg`;

function productSchema(product: ProductItem) {
  const offer = (price: number, name?: string) => ({
    '@type': 'Offer',
    ...(name ? { name } : {}),
    price,
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
    url: productUrl(product),
  });
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.desc.en,
    image: shareImage(product),
    brand: { '@type': 'Brand', name: 'Yersolid Studio' },
    offers: product.variants
      ? product.variants.map((v) => offer(v.price, v.id === 'personal' ? 'Personal license' : 'Commercial license'))
      : offer(product.price),
  };
}

function replaceOnce(html: string, pattern: RegExp, value: string): string {
  if (!pattern.test(html)) throw new Error(`index.html no longer matches ${pattern}`);
  return html.replace(pattern, () => value);
}

const withNoscript = (html: string, body: string) =>
  replaceOnce(html, /<div id="root"><\/div>/, `<div id="root"></div>\n    <noscript>${body}</noscript>`);

const withHead = (html: string, extra: string) => replaceOnce(html, /<\/head>/, `${extra}\n  </head>`);

export function homePage(html: string): string {
  const list = PRODUCTS.map(
    (p) =>
      `<li><a href="${productPath(p.slug)}">${escapeHtml(p.name)}</a>, ${priceText(p)}. ${escapeHtml(p.tagline.en)}</li>`
  ).join('');
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'OnlineStore',
    name: 'Yersolid Studio',
    url: SITE_URL,
    logo: `${SITE_URL}/assets/logo.jpg`,
    sameAs: [STORE_URL],
  };
  return withHead(withNoscript(html, `<h1>Yersolid Studio</h1><ul>${list}</ul>`), jsonLd(schema));
}

export function productPage(html: string, product: ProductItem): string {
  const title = escapeHtml(`${product.name} | Yersolid Studio`);
  const description = escapeHtml(`${priceText(product)}. ${product.desc.en}`);
  const url = productUrl(product);
  const image = shareImage(product);

  let page = html;
  page = replaceOnce(page, /<title>[^<]*<\/title>/, `<title>${title}</title>`);
  page = replaceOnce(page, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);
  page = replaceOnce(page, /<meta\s+name="description"[^>]*>/, `<meta name="description" content="${description}" />`);
  page = replaceOnce(page, /<meta\s+property="og:title"[^>]*>/, `<meta property="og:title" content="${title}" />`);
  page = replaceOnce(
    page,
    /<meta\s+property="og:description"[^>]*>/,
    `<meta property="og:description" content="${description}" />`
  );
  page = replaceOnce(page, /<meta\s+name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${title}" />`);
  page = replaceOnce(
    page,
    /<meta\s+name="twitter:description"[^>]*>/,
    `<meta name="twitter:description" content="${description}" />`
  );
  page = replaceOnce(page, /<meta\s+property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`);
  page = replaceOnce(page, /<meta\s+property="og:image"[^>]*>/, `<meta property="og:image" content="${image}" />`);

  const body = [
    `<h1>${escapeHtml(product.name)}</h1>`,
    `<p>${description}</p>`,
    `<ul>${product.features.en.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}</ul>`,
    `<p><a href="${product.href}">Gumroad</a> <a href="/">Yersolid Studio</a></p>`,
  ].join('');
  return withHead(withNoscript(page, body), jsonLd(productSchema(product)));
}

export function sitemap(): string {
  const urls = [`${SITE_URL}/`, ...PRODUCTS.map(productUrl)];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`;
}
