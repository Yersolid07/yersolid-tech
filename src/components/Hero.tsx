import { useLanguage } from '../context/LanguageContext';
import { useProductLink } from '../context/ProductContext';
import { demoLink } from '../data/catalog';
import { findProduct, KIT_SLUG } from '../data/products';
import { ProductVideo } from './ProductVideo';

export function Hero() {
  const { lang, t } = useLanguage();
  const link = useProductLink();
  const kit = findProduct(KIT_SLUG);
  if (!kit?.demoUrl) return null;

  return (
    <section id="top" className="mx-auto grid max-w-[1240px] gap-8 px-4 pb-14 pt-8 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-14 lg:pb-20 lg:pt-14">
      <div>
        <h1 className="display text-[clamp(34px,4.6vw,58px)] leading-[1.04]">{t.hero.title}</h1>
        <p className="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-stone">{t.hero.sub}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={demoLink(kit.demoUrl, window.location.search)} className="button button-primary">
            {t.hero.primary}
          </a>
          <a {...link(KIT_SLUG)} className="button button-quiet">
            {t.hero.secondary}
          </a>
        </div>
        <p className="mt-5 max-w-[56ch] text-[15px] leading-relaxed text-stone-dim">{kit.demoNote?.[lang]}</p>
      </div>
      <ProductVideo product={kit} />
    </section>
  );
}
