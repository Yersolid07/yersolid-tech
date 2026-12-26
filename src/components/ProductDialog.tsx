import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useProduct } from '../context/ProductContext';
import { buyLabel, checkoutUrl, demoLink, formatPrice, productPath } from '../data/catalog';
import type { ProductItem } from '../data/products';
import { Dialog } from './Dialog';
import { CheckGlyph, ExternalGlyph, LinkGlyph } from './Icons';
import { ProductPicture } from './ProductPicture';
import { ProductVideo } from './ProductVideo';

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

function MoreAboutProduct({ product }: { product: ProductItem }) {
  const { lang, t } = useLanguage();
  const heading = 'mt-7 text-[15px] font-semibold text-ivory';

  return (
    <>
      {product.canChange && (
        <>
          <h3 className={heading}>{t.product.canChange}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-stone">{product.canChange[lang]}</p>
        </>
      )}
      {product.steps && (
        <>
          <h3 className={heading}>{t.product.steps}</h3>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-[15px] leading-snug text-stone">
            {product.steps[lang].map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </>
      )}
      {product.fit && (
        <>
          <h3 className={heading}>{t.product.goodFit}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-stone">{product.fit.good[lang]}</p>
          <h3 className="mt-4 text-[15px] font-semibold text-ivory">{t.product.notFit}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-stone">{product.fit.bad[lang]}</p>
        </>
      )}
      {product.questions && (
        <>
          <h3 className={heading}>{t.product.questions}</h3>
          <dl className="mt-3 space-y-3 text-[15px] leading-relaxed">
            {product.questions[lang].map((item) => (
              <div key={item.q}>
                <dt className="font-semibold text-ivory">{item.q}</dt>
                <dd className="text-stone">{item.a}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
      {product.note && <p className="mt-6 text-[14px] text-stone-dim">{product.note[lang]}</p>}
    </>
  );
}

function ProductDetail({ product }: { product: ProductItem }) {
  const { lang, t } = useLanguage();
  const facts = [
    [t.product.format, product.format[lang]],
    [t.product.needs, product.needs[lang]],
    [t.product.license, product.license[lang]],
    [t.product.refund, product.refund[lang]],
    ...(product.printing ? [[t.product.printing, product.printing[lang]]] : []),
    ...(product.madeWith ? [[t.product.madeWith, product.madeWith[lang]]] : []),
  ];

  return (
    <>
      <div className="product-detail">
        <div className="product-detail-media">
          {product.video ? (
            <ProductVideo product={product} />
          ) : (
            <ProductPicture
              image={product.cover}
              sizes="(min-width: 1024px) 560px, 100vw"
              alt={product.name[lang]}
              className="rounded-xl"
            />
          )}
          {product.demoNote && (
            <p className="mt-3 text-[15px] leading-relaxed text-stone">{product.demoNote[lang]}</p>
          )}
        </div>
        <div className="product-detail-main">
          <h2 className="display text-[clamp(26px,3vw,36px)]">{product.name[lang]}</h2>
          <p className="mt-2 flex flex-wrap items-baseline gap-x-3 text-[17px] text-stone">
            <span className="text-[22px] font-bold tabular-nums text-ivory">{formatPrice(product.price, lang)}</span>
            <span>{product.tagline[lang]}</span>
          </p>
          <p className="mt-4 text-[16px] leading-relaxed text-stone">{product.desc[lang]}</p>

          <h3 className="mt-7 text-[15px] font-semibold text-ivory">{t.product.inside}</h3>
          <ul className="mt-3 space-y-2.5">
            {product.features[lang].map((feature) => (
              <li key={feature} className="flex items-start gap-2.5 text-[15px] leading-snug text-stone">
                <CheckGlyph size={16} className="mt-0.5 shrink-0 text-mint" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <MoreAboutProduct product={product} />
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
        <div className="flex grow flex-wrap justify-end gap-2.5">
          {product.demoUrl && (
            <a href={demoLink(product.demoUrl, window.location.search)} className="button button-quiet grow sm:grow-0">
              {t.product.tryDemo}
            </a>
          )}
          <a
            href={checkoutUrl(product, window.location.search)}
            target="_blank"
            rel="noopener noreferrer"
            className="button button-primary grow sm:grow-0"
          >
            {buyLabel(product, lang)}
            <ExternalGlyph size={15} />
          </a>
        </div>
      </div>
    </>
  );
}

export function ProductDialog() {
  const { lang, t } = useLanguage();
  const { product, closeProduct } = useProduct();
  if (!product) return null;
  return (
    <Dialog
      label={product.name[lang]}
      closeLabel={t.product.close}
      onClose={closeProduct}
      toolbar={<CopyLinkButton slug={product.slug} />}
    >
      <ProductDetail key={product.slug} product={product} />
    </Dialog>
  );
}
