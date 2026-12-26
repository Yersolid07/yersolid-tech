import type { Lang, ProductImage, ProductItem } from './products.ts';

export function formatPrice(price: number, lang: Lang): string {
  if (price === 0) return lang === 'id' ? 'Gratis' : 'Free';
  return `$${price}`;
}

const SHOP_TRACKING = { utm_source: 'shop', utm_medium: 'site', utm_campaign: 'kit-launch' };
const TRACKING_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

/** Gumroad link that keeps the campaign a visitor arrived with, so a sale is credited to that post. */
export function checkoutUrl(product: ProductItem, search = ''): string {
  const arrived = new URLSearchParams(search);
  const url = new URL(product.href);
  if (arrived.get('utm_source')) {
    for (const key of TRACKING_KEYS) {
      const value = arrived.get(key);
      if (value) url.searchParams.set(key, value);
    }
  } else {
    for (const [key, value] of Object.entries(SHOP_TRACKING)) url.searchParams.set(key, value);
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

export const imageSrcSet = (image: ProductImage) =>
  [480, 800, image.width].map((w) => `${imageUrl(image, w)} ${w}w`).join(', ');
