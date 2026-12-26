import { useLanguage } from '../context/LanguageContext';
import { useProductLink } from '../context/ProductContext';
import { findProduct, RETRO_SLUG } from '../data/products';
import { ProductVideo } from './ProductVideo';

export function Hero() {
  const { t } = useLanguage();
  const link = useProductLink();
  const lead = findProduct(RETRO_SLUG);
  if (!lead) return null;

  return (
    <section id="top" className="mx-auto grid max-w-[1240px] gap-8 px-4 pb-14 pt-8 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-14 lg:pb-20 lg:pt-14">
      <div>
        <h1 className="display text-[clamp(34px,4.6vw,58px)] leading-[1.04]">{t.hero.title}</h1>
        <p className="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-stone">{t.hero.sub}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a {...link(RETRO_SLUG)} className="button button-primary">
            {t.hero.primary}
          </a>
          <a href="#catalog" className="button button-quiet">
            {t.hero.secondary}
          </a>
        </div>
      </div>
      <ProductVideo product={lead} />
    </section>
  );
}
