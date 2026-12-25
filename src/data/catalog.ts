import {
  PRODUCTS,
  type Lang,
  type LicenseId,
  type ProductCategory,
  type ProductImage,
  type ProductItem,
} from './products.ts';

const normalize = (value: string) =>
  value.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();

/** Both languages are searchable, so "budget" still works while the page is in Indonesian. */
const SEARCH_INDEX = new Map(
  PRODUCTS.map((p) => [
    p.slug,
    normalize(
      [
        p.name,
        p.shortName,
        ...(['en', 'id'] as const).flatMap((l) => [p.tagline[l], p.desc[l], p.format[l], ...p.features[l]]),
      ].join(' ')
    ),
  ])
);

export function filterProducts(category: ProductCategory, query = ''): ProductItem[] {
  const words = normalize(query).split(' ').filter(Boolean);
  const matches = PRODUCTS.filter((product) => {
    if (category !== 'all' && !product.categories.includes(category)) return false;
    const haystack = SEARCH_INDEX.get(product.slug) ?? '';
    return words.every((word) => haystack.includes(word));
  });
  if (words.length === 0) return matches;
  // The Vault mentions every suite by name, so products named in the query go first.
  const named = (p: ProductItem) => words.every((word) => normalize(p.name).includes(word));
  return [...matches.filter(named), ...matches.filter((p) => !named(p))];
}

export function countByCategory(category: ProductCategory): number {
  return category === 'all' ? PRODUCTS.length : PRODUCTS.filter((p) => p.categories.includes(category)).length;
}

export function formatPrice(price: number, lang: Lang): string {
  if (price === 0) return lang === 'id' ? 'Gratis' : 'Free';
  return `$${price}`;
}

const findVariant = (product: ProductItem, license?: LicenseId) =>
  license ? product.variants?.find((v) => v.id === license) : undefined;

export function checkoutUrl(product: ProductItem, license?: LicenseId): string {
  const variant = findVariant(product, license);
  return variant ? `${product.href}?option=${encodeURIComponent(variant.optionId)}` : product.href;
}

export interface BuyAction {
  kind: 'buy' | 'free';
  label: string;
  href: string;
}

export function buyAction(product: ProductItem, lang: Lang, license?: LicenseId): BuyAction {
  const href = checkoutUrl(product, license);
  if (product.price === 0) {
    return { kind: 'free', href, label: lang === 'id' ? 'Ambil gratis di Gumroad' : 'Get it free on Gumroad' };
  }
  const price = findVariant(product, license)?.price ?? product.price;
  return {
    kind: 'buy',
    href,
    label: lang === 'id' ? `Beli di Gumroad, $${price}` : `Buy on Gumroad, $${price}`,
  };
}

export const productPath = (slug: string) => `/p/${slug}/`;

export function slugFromPath(pathname: string): string | null {
  return /^\/p\/([a-z0-9-]+)\/?$/.exec(pathname)?.[1] ?? null;
}

export const imageUrl = (image: ProductImage, width: number = image.width) =>
  `/assets/img/${image.id}-${width}.webp`;

export const imageSrcSet = (image: ProductImage) =>
  [480, 800, image.width].map((w) => `${imageUrl(image, w)} ${w}w`).join(', ');
