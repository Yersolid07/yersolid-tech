import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useProduct, useProductLink } from '../context/ProductContext';
import { useViewMode } from '../context/ViewModeContext';
import { buyAction, formatPrice, productPath } from '../data/catalog';
import { VAULT_SLUG, type LicenseId, type ProductItem } from '../data/products';
import { Dialog } from './Dialog';
import { CheckGlyph, ExternalGlyph, LinkGlyph } from './Icons';
import { ProductPicture } from './ProductPicture';

type CopyState = 'idle' | 'copied' | 'failed';

function CopyLinkButton({ slug }: { slug: string }) {
  const { t } = useLanguage();
  const [state, setState] = useState<CopyState>('idle');

  useEffect(() => {
    if (state === 'idle') return;
    const id = window.setTimeout(() => setState('idle'), 2600);
    return () => window.clearTimeout(id);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin + productPath(slug));
      setState('copied');
    } catch {
      setState('failed');
    }
  };

  const label = { idle: t.product.copyLink, copied: t.product.copied, failed: t.product.copyFailed }[state];
  return (
    <button type="button" onClick={copy} className="button button-quiet button-small">
      {state === 'copied' ? <CheckGlyph size={15} /> : <LinkGlyph size={15} />}
      <span aria-live="polite">{label}</span>
    </button>
  );
}

function Gallery({ product }: { product: ProductItem }) {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  const { gallery } = product;
  const image = gallery[index];

  return (
    <div
      onKeyDown={(e) => {
        const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (step === 0 || gallery.length < 2) return;
        e.preventDefault();
        setIndex((i) => (i + step + gallery.length) % gallery.length);
      }}
    >
      <ProductPicture
        key={image.id}
        image={image}
        eager
        sizes="(min-width: 1024px) 560px, 100vw"
        alt={`${product.name}. ${t.product.imageLabel(index + 1, gallery.length)}`}
        className="rounded-xl"
      />
      <p className="mt-2 min-h-[20px] text-[13px] text-stone-dim">{image.illustration ? t.product.illustration : ''}</p>
      {gallery.length > 1 && (
        <div className="mt-2 grid grid-cols-5 gap-2">
          {gallery.map((thumb, i) => (
            <button
              key={thumb.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={t.product.imageLabel(i + 1, gallery.length)}
              aria-current={i === index ? 'true' : undefined}
              className="thumb"
            >
              <ProductPicture image={thumb} alt="" sizes="112px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function LicensePicker({
  product,
  value,
  onChange,
}: {
  product: ProductItem;
  value: LicenseId;
  onChange: (next: LicenseId) => void;
}) {
  const { lang, t } = useLanguage();
  if (!product.variants) return null;
  const names: Record<LicenseId, string> = { personal: 'Personal', commercial: lang === 'id' ? 'Komersial' : 'Commercial' };
  const hints: Record<LicenseId, string> = { personal: t.product.personalHint, commercial: t.product.commercialHint };

  return (
    <fieldset className="mt-6">
      <legend className="text-[15px] font-semibold text-ivory">{t.product.chooseLicense}</legend>
      <div className="mt-3 grid gap-2">
        {product.variants.map((variant) => (
          <label key={variant.id} className="license-option">
            <input
              type="radio"
              name={`license-${product.slug}`}
              value={variant.id}
              checked={value === variant.id}
              onChange={() => onChange(variant.id)}
            />
            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-ivory">{names[variant.id]}</span>
              <span className="block text-[14px] leading-snug text-stone">{hints[variant.id]}</span>
            </span>
            <span className="text-[18px] font-bold tabular-nums text-ivory">${variant.price}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function ProductDetail({ product }: { product: ProductItem }) {
  const { lang, t } = useLanguage();
  const link = useProductLink();
  const [license, setLicense] = useState<LicenseId>('personal');
  const action = buyAction(product, lang, product.variants ? license : undefined);
  const facts = [
    [t.product.format, product.format[lang]],
    [t.product.needs, product.needs[lang]],
    [t.product.license, product.license[lang]],
    [t.product.refund, product.refund[lang]],
  ];

  return (
    <>
      <div className="product-detail">
        <div className="product-detail-media">
          <Gallery product={product} />
        </div>
        <div className="product-detail-main">
          <h2 className="display text-[clamp(26px,3vw,36px)]">{product.name}</h2>
          <p className="mt-2 flex flex-wrap items-baseline gap-x-3 text-[17px] text-stone">
            {!product.variants && (
              <span className="text-[22px] font-bold tabular-nums text-ivory">{formatPrice(product.price, lang)}</span>
            )}
            {product.comparePrice && <s className="tabular-nums text-stone-dim">${product.comparePrice}</s>}
            <span>{product.tagline[lang]}</span>
          </p>
          <p className="mt-4 text-[16px] leading-relaxed text-stone">{product.desc[lang]}</p>

          <LicensePicker product={product} value={license} onChange={setLicense} />
          {product.inVault && (
            <p className="mt-3 text-[14px] leading-relaxed text-stone">
              {t.product.vaultHint}{' '}
              <a {...link(VAULT_SLUG)} className="text-link">
                {t.product.vaultLink}
              </a>
            </p>
          )}

          <h3 className="mt-7 text-[15px] font-semibold text-ivory">{t.product.inside}</h3>
          <ul className="mt-3 space-y-2.5">
            {product.features[lang].map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-[15px] leading-snug text-stone">
                <CheckGlyph size={16} className="mt-0.5 shrink-0 text-mint" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
        <dl className="facts">
          {facts.map(([term, detail]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="buy-bar">
        <p className="hidden text-[14px] text-stone sm:block">{t.product.checkoutNote}</p>
        <a href={action.href} target="_blank" rel="noopener noreferrer" className="button button-primary grow sm:grow-0">
          {action.label}
          <ExternalGlyph size={15} />
        </a>
      </div>
    </>
  );
}

export function ProductDialog() {
  const { t } = useLanguage();
  const { mode } = useViewMode();
  const { product, closeProduct } = useProduct();
  if (!product) return null;
  return (
    <Dialog
      label={product.name}
      closeLabel={t.product.close}
      onClose={closeProduct}
      placement={mode === 'studio' ? 'side' : 'center'}
      toolbar={<CopyLinkButton slug={product.slug} />}
    >
      <ProductDetail key={product.slug} product={product} />
    </Dialog>
  );
}
