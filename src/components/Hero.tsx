import type { CSSProperties } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useProductLink } from '../context/ProductContext';
import { formatPrice } from '../data/catalog';
import { findProduct, STARTER_SLUG, VAULT_SLUG } from '../data/products';
import { ProductPicture } from './ProductPicture';

/** Front card first. */
const DRAWER_SLUGS = [
  VAULT_SLUG,
  'canva-journals-vault',
  'finance-sheets-suite',
  'kids-science-storybooks',
  'notion-life-os',
];

function ProductDrawer() {
  const { lang, t } = useLanguage();
  const link = useProductLink();

  return (
    <div className="drawer">
      <ul className="drawer-cards" aria-label={t.hero.drawerLabel}>
        {DRAWER_SLUGS.map((slug, i) => {
          const product = findProduct(slug);
          if (!product) return null;
          return (
            <li key={slug} style={{ '--i': i } as CSSProperties}>
              <a {...link(slug)} aria-label={`${product.name}, ${formatPrice(product.price, lang)}`}>
                <ProductPicture image={product.gallery[0]} alt="" eager sizes="(min-width: 1024px) 500px, 88vw" />
              </a>
            </li>
          );
        })}
      </ul>
      <div className="drawer-front" aria-hidden="true">
        <span className="drawer-label">{t.hero.drawerLabel}</span>
        <span className="drawer-handle" />
      </div>
    </div>
  );
}

export function Hero() {
  const { t } = useLanguage();
  const link = useProductLink();

  return (
    <section id="top" className="mx-auto grid max-w-[1240px] gap-8 px-4 pb-14 pt-8 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-14 lg:pb-20 lg:pt-14">
      <div>
        <h1 className="display text-[clamp(34px,5vw,62px)] leading-[1.02]">{t.hero.title}</h1>
        <p className="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-stone">{t.hero.sub}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#catalog" className="button button-primary">
            {t.hero.primary}
          </a>
          <a {...link(STARTER_SLUG)} className="button button-quiet">
            {t.hero.secondary}
          </a>
        </div>
        <p className="mt-5 text-[15px] text-stone-dim">{t.hero.trust}</p>
      </div>
      <ProductDrawer />
    </section>
  );
}
