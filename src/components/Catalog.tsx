import { useLanguage } from '../context/LanguageContext';
import { useProduct, useProductLink } from '../context/ProductContext';
import { formatPrice } from '../data/catalog';
import { PRODUCTS, type ProductItem } from '../data/products';
import { ProductPicture } from './ProductPicture';

function ProductCard({ product }: { product: ProductItem }) {
  const { lang } = useLanguage();
  const link = useProductLink();

  return (
    <li>
      <a {...link(product.slug)} className="product-card">
        <span className="product-card-media">
          <ProductPicture
            image={product.card ?? product.cover}
            alt=""
            sizes="(min-width: 1240px) 382px, (min-width: 1024px) 31vw, (min-width: 640px) 46vw, 132px"
            className={product.card ? 'product-picture-fill' : ''}
          />
        </span>
        <span className="product-card-text">
          <span className="display text-[18px] leading-tight sm:text-[22px]">{product.name[lang]}</span>
          <span className="text-[15px] leading-snug text-stone">{product.tagline[lang]}</span>
          <span className="mt-auto pt-1.5 text-[17px] font-bold tabular-nums text-ivory">
            {formatPrice(product.price, lang)}
          </span>
        </span>
      </a>
    </li>
  );
}

export function Catalog() {
  const { t } = useLanguage();
  const { missing } = useProduct();

  return (
    <section id="catalog" className="section">
      {missing && (
        <div role="status" className="notice mb-8">
          <p className="font-semibold text-ivory">{t.collection.missingTitle}</p>
          <p className="mt-1 text-stone">{t.collection.missingBody}</p>
        </div>
      )}
      <h2 className="section-title">{t.collection.title}</h2>
      <ul className="product-grid">
        {PRODUCTS.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </ul>
      <p className="mt-6 text-[14px] text-stone-dim">{t.collection.footerNote}</p>
    </section>
  );
}
