import { productPath } from '../src/data/catalog.ts';
import { ABOUT, ABOUT_PATH, splitLinks } from '../src/data/about.ts';
import { GUIDES, GUIDES_PATH, guidePath } from '../src/data/guides.ts';
import { LISTED_PRODUCTS, SITE_URL, STORE_URL, type ProductItem } from '../src/data/products.ts';

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const jsonLd = (data: object) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

const priceText = (product: ProductItem) => (product.price === 0 ? 'Free' : `$${product.price}`);

export const productUrl = (product: ProductItem) => SITE_URL + productPath(product.slug);
/** Link previews on several networks still reject WebP, so the original JPEG covers stay in use here. */
const shareImage = (product: ProductItem) => `${SITE_URL}/assets/covers/${product.cover.id}.jpg`;

function productSchema(product: ProductItem) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name.en,
    description: product.desc.en,
    image: shareImage(product),
    brand: { '@type': 'Brand', name: 'Yersolid Studio' },
    offers: {
      '@type': 'Offer',
      price: product.price,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: productUrl(product),
    },
  };
}

const pageLinks = `<p><a href="${ABOUT_PATH}">${ABOUT.en.title}</a> <a href="${GUIDES_PATH}">Free guides</a></p>`;

function replaceOnce(html: string, pattern: RegExp, value: string): string {
  if (!pattern.test(html)) throw new Error(`index.html no longer matches ${pattern}`);
  return html.replace(pattern, () => value);
}

const withNoscript = (html: string, body: string) =>
  replaceOnce(html, /<div id="root"><\/div>/, `<div id="root"></div>\n    <noscript>${body}</noscript>`);

const withHead = (html: string, extra: string) => replaceOnce(html, /<\/head>/, `${extra}\n  </head>`);

export function homePage(html: string): string {
  const list = LISTED_PRODUCTS.map(
    (p) =>
      `<li><a href="${productPath(p.slug)}">${escapeHtml(p.name.en)}</a>, ${priceText(p)}. ${escapeHtml(p.tagline.en)}</li>`
  ).join('');
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'OnlineStore',
    name: 'Yersolid Studio',
    url: SITE_URL,
    logo: `${SITE_URL}/assets/logo.jpg`,
    sameAs: [STORE_URL],
  };
  return withHead(withNoscript(html, `<h1>Yersolid Studio</h1><ul>${list}</ul>${pageLinks}`), jsonLd(schema));
}

interface PageHead {
  title: string;
  description: string;
  url: string;
  image?: string;
}

const robotsNoindex = (html: string) =>
  replaceOnce(html, /<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, follow" />');

function withPageHead(html: string, head: PageHead): string {
  const title = escapeHtml(head.title);
  const description = escapeHtml(head.description);
  let page = html;
  page = replaceOnce(page, /<title>[^<]*<\/title>/, `<title>${title}</title>`);
  page = replaceOnce(page, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${head.url}" />`);
  page = replaceOnce(page, /<meta\s+property="og:url"[^>]*>/, `<meta property="og:url" content="${head.url}" />`);
  for (const [attribute, key, value] of [
    ['name', 'description', description],
    ['property', 'og:title', title],
    ['property', 'og:description', description],
    ['name', 'twitter:title', title],
    ['name', 'twitter:description', description],
    ...(head.image ? [['property', 'og:image', head.image]] : []),
  ]) {
    page = replaceOnce(
      page,
      new RegExp(`<meta\\s+${attribute}="${key}"[^>]*>`),
      `<meta ${attribute}="${key}" content="${value}" />`
    );
  }
  return page;
}

export function productPage(html: string, product: ProductItem): string {
  const description = `${priceText(product)}. ${product.desc.en}`;
  const page = withPageHead(product.unlisted ? robotsNoindex(html) : html, {
    title: `${product.name.en} | Yersolid Studio`,
    description,
    url: productUrl(product),
    image: shareImage(product),
  });

  const body = [
    `<h1>${escapeHtml(product.name.en)}</h1>`,
    `<p>${escapeHtml(description)}</p>`,
    `<ul>${product.features.en.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}</ul>`,
    `<p><a href="${product.href}">Gumroad</a> <a href="/">Yersolid Studio</a></p>`,
    pageLinks,
  ].join('');
  return withHead(withNoscript(page, body), jsonLd(productSchema(product)));
}

const linkedHtml = (value: string) =>
  splitLinks(value)
    .map((part) => (part.href ? `<a href="${part.href}">${escapeHtml(part.text)}</a>` : escapeHtml(part.text)))
    .join('');

export function aboutPage(html: string): string {
  const about = ABOUT.en;
  const page = withPageHead(html, {
    title: `${about.title} | Yersolid Studio`,
    description: about.description,
    url: SITE_URL + ABOUT_PATH,
  });
  const sections = about.sections.map(
    (section) =>
      `<h2>${escapeHtml(section.heading)}</h2>${section.paragraphs.map((p) => `<p>${linkedHtml(p)}</p>`).join('')}`
  );
  return withNoscript(
    page,
    `<h1>${escapeHtml(about.title)}</h1><p>${escapeHtml(about.intro)}</p>${sections.join('')}<p><a href="/">Yersolid Studio</a></p>`
  );
}

/** nginx sends this with status 404. The app adds the "not in the shop" notice. */
export function notFoundPage(html: string): string {
  const page = robotsNoindex(html).replace(/\s*<link rel="canonical"[^>]*>/, '');
  return withNoscript(page, '<h1>Page not found</h1><p><a href="/">Yersolid Studio</a></p>');
}

export function sitemap(): string {
  const paths = [
    '/',
    ...LISTED_PRODUCTS.map((p) => productPath(p.slug)),
    ABOUT_PATH,
    GUIDES_PATH,
    ...GUIDES.map((g) => guidePath(g.slug)),
  ];
  const urls = paths.map((path) => SITE_URL + path);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n')}
</urlset>
`;
}
