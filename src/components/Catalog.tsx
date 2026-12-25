import { useMemo, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useProduct, useProductLink } from '../context/ProductContext';
import { countByCategory, filterProducts, formatPrice } from '../data/catalog';
import type { ProductCategory, ProductItem } from '../data/products';
import { withTransition } from '../lib';
import { CloseGlyph, SearchGlyph } from './Icons';
import { ProductPicture } from './ProductPicture';

function ProductCard({ product, wide }: { product: ProductItem; wide: boolean }) {
  const { lang, t } = useLanguage();
  const link = useProductLink();
  const price = formatPrice(product.price, lang);

  return (
    <li
      className={wide ? 'product-featured' : undefined}
      style={{ viewTransitionName: `product-${product.slug}` }}
    >
      <a {...link(product.slug)} className="product-card">
        <span className="product-card-media">
          <ProductPicture
            image={product.gallery[0]}
            alt=""
            sizes={`(min-width: 1024px) ${wide ? 720 : 390}px, (min-width: 640px) ${wide ? 60 : 46}vw, 132px`}
          />
        </span>
        <span className="product-card-text">
          <span
            className={`display text-[18px] leading-tight ${wide ? 'sm:text-[clamp(26px,3vw,38px)]' : 'sm:text-[20px]'}`}
          >{product.name}</span>
          <span className="text-[15px] leading-snug text-stone">{product.tagline[lang]}</span>
          {wide && (
            <span className="hidden text-[16px] leading-relaxed text-stone lg:block">{product.desc[lang]}</span>
          )}
          <span className="mt-auto flex flex-wrap items-baseline gap-x-2 pt-1.5">
            <span className="text-[17px] font-bold tabular-nums text-ivory">
              {product.variants ? t.collection.from(price) : price}
            </span>
            {product.comparePrice && <s className="tabular-nums text-stone-dim">${product.comparePrice}</s>}
          </span>
          {wide && <span className="text-[15px] text-mint">{t.collection.saveBadge}</span>}
        </span>
      </a>
    </li>
  );
}

export function FilterChips({
  value,
  onChange,
}: {
  value: ProductCategory;
  onChange: (next: ProductCategory) => void;
}) {
  const { t } = useLanguage();
  return (
    <div role="group" aria-label={t.collection.filterLabel} className="chips">
      {t.collection.filters.map((filter) => (
        <button
          key={filter.key}
          type="button"
          aria-pressed={value === filter.key}
          onClick={() => onChange(filter.key)}
          className="chip"
        >
          {filter.label}
          <span className="chip-count">{countByCategory(filter.key)}</span>
        </button>
      ))}
    </div>
  );
}

export function Catalog() {
  const { t } = useLanguage();
  const { missing } = useProduct();
  const [category, setCategory] = useState<ProductCategory>('all');
  const [query, setQuery] = useState('');
  const results = useMemo(() => filterProducts(category, query), [category, query]);

  const reset = () =>
    withTransition(() => {
      setCategory('all');
      setQuery('');
    });

  return (
    <section id="catalog" className="section">
      {missing && (
        <div role="status" className="notice mb-8">
          <p className="font-semibold text-ivory">{t.collection.missingTitle}</p>
          <p className="mt-1 text-stone">{t.collection.missingBody}</p>
        </div>
      )}
      <h2 className="section-title">{t.collection.title}</h2>
      <p className="section-lead">{t.collection.body}</p>

      <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <FilterChips value={category} onChange={(next) => withTransition(() => setCategory(next))} />
        <div className="search">
          <SearchGlyph size={18} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label={t.collection.searchLabel}
            placeholder={t.collection.searchPlaceholder}
            autoComplete="off"
            spellCheck={false}
          />
          {query && (
            <button type="button" onClick={() => setQuery('')} aria-label={t.collection.clearSearch}>
              <CloseGlyph size={14} />
            </button>
          )}
        </div>
      </div>
      <p role="status" className="mt-4 text-[15px] text-stone-dim">
        {t.collection.count(results.length)}
      </p>

      {results.length > 0 ? (
        <ul className="product-grid">
          {results.map((product) => (
            <ProductCard key={product.slug} product={product} wide={Boolean(product.featured) && results.length > 1} />
          ))}
        </ul>
      ) : (
        <div className="notice mt-4">
          <p className="text-[18px] font-semibold text-ivory">{t.collection.emptyTitle(query.trim())}</p>
          <p className="mt-1 text-stone">{t.collection.emptyBody}</p>
          <button type="button" onClick={reset} className="button button-primary mt-4">
            {t.collection.emptyAction}
          </button>
        </div>
      )}
      <p className="mt-6 text-[14px] text-stone-dim">{t.collection.footerNote}</p>
    </section>
  );
}
