import type { Lang, ProductImage, ProductItem } from './products.ts';

export function formatPrice(price: number, lang: Lang): string {
  if (price === 0) return lang === 'id' ? 'Gratis' : 'Free';
  return `$${price}`;
}

const SHOP_TRACKING = { utm_source: 'shop', utm_medium: 'site' };
const DEFAULT_CAMPAIGN = 'kit-launch';
const TRACKING_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

function arrivalTags(search: string): [string, string][] {
  const arrived = new URLSearchParams(search);
  if (!arrived.get('utm_source')) return [];
  return TRACKING_KEYS.flatMap((key): [string, string][] => {
    const value = arrived.get(key);
    return value ? [[key, value]] : [];
  });
}

/** The demo has its own buy buttons, so it needs the visitor's campaign too. */
export function demoLink(demoUrl: string, search = ''): string {
  const tags = new URLSearchParams(arrivalTags(search)).toString();
  return tags ? `${demoUrl}?${tags}` : demoUrl;
}

/** Gumroad link that keeps the campaign a visitor arrived with, so a sale is credited to that post. */
export function checkoutUrl(product: ProductItem, search = ''): string {
  const url = new URL(product.href);
  const tags = arrivalTags(search);
  const shopTags = { ...SHOP_TRACKING, utm_campaign: product.campaign ?? DEFAULT_CAMPAIGN };
  for (const [key, value] of tags.length > 0 ? tags : Object.entries(shopTags)) {
    url.searchParams.set(key, value);
  }
  return url.toString();
}

export function buyLabel(product: ProductItem, lang: Lang): string {
  if (product.price === 0) return lang === 'id' ? 'Ambil gratis di Gumroad' : 'Get it free on Gumroad';
  return lang === 'id' ? `Beli di Gumroad, $${product.price}` : `Buy on Gumroad, $${product.price}`;
}

export const productPath = (slug: string) => `/p/${slug}/`;

export function slugFromPath(pathname: string): string | null {
  return /^\/p\/([a-z0-9-]+)\/?$/.exec(pathname)?.[1] ?? null;
}

export const imageUrl = (image: ProductImage, width: number = image.width) =>
  `/assets/img/${image.id}-${width}.webp`;

/** Never wider than the original, so a small image is not stretched. */
export const imageWidths = (image: ProductImage) => [480, 800].filter((w) => w < image.width).concat(image.width);

export const imageSrcSet = (image: ProductImage) =>
  imageWidths(image).map((w) => `${imageUrl(image, w)} ${w}w`).join(', ');
