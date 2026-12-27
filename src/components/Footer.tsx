import { useLanguage } from '../context/LanguageContext';
import { useProductLink } from '../context/ProductContext';
import { ABOUT_PATH } from '../data/about';
import { GUIDES, guidePath } from '../data/guides';
import {
  LISTED_PRODUCTS,
  STORE_URL,
  STUDIO_THREADS_HANDLE,
  STUDIO_THREADS_URL,
} from '../data/products';

export function Footer() {
  const { lang, t } = useLanguage();
  const link = useProductLink();

  return (
    <footer className="site-footer">
      <div className="mx-auto grid max-w-[1240px] gap-8 px-4 py-12 sm:px-6 sm:grid-cols-2 lg:grid-cols-[1fr_1.4fr_1.2fr_0.8fr]">
        <div>
          <p translate="no" className="display text-[22px]">
            Yersolid Studio
          </p>
          <p className="mt-2 max-w-[36ch] text-[15px] leading-relaxed text-stone">{t.footer.desc}</p>
        </div>
        <nav aria-labelledby="footer-products">
          <h2 id="footer-products" className="text-[15px] font-semibold text-ivory">
            {t.footer.productsHeading}
          </h2>
          <ul className="mt-2">
            {LISTED_PRODUCTS.map((p) => (
              <li key={p.slug}>
                <a {...link(p.slug)} className="footer-link">
                  {p.name[lang]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="footer-guides">
          <h2 id="footer-guides" className="text-[15px] font-semibold text-ivory">
            {t.footer.guidesHeading}
          </h2>
          <ul className="mt-2">
            {GUIDES.map((guide) => (
              <li key={guide.slug}>
                <a href={guidePath(guide.slug)} hrefLang="en" className="footer-link">
                  {guide.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-[15px] font-semibold text-ivory">{t.footer.studioHeading}</h2>
          <ul className="mt-2">
            <li>
              <a href={ABOUT_PATH} className="footer-link">
                {t.footer.aboutLink}
              </a>
            </li>
            <li>
              <a href={STORE_URL} target="_blank" rel="noopener noreferrer" className="footer-link">
                {t.footer.storeLink}
              </a>
            </li>
            <li>
              <a href={STUDIO_THREADS_URL} target="_blank" rel="noopener noreferrer" className="footer-link">
                Threads @{STUDIO_THREADS_HANDLE}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-x-6 gap-y-1 px-4 pb-8 text-[14px] text-stone-dim sm:px-6">
        <span>
          © {new Date().getFullYear()} {t.footer.rights}
        </span>
        <span>{t.footer.checkoutBy}</span>
      </p>
    </footer>
  );
}
