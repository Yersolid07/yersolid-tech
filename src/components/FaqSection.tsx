import { useLanguage } from '../context/LanguageContext';
import { ABOUT_PATH } from '../data/about';
import { STUDIO_THREADS_HANDLE, STUDIO_THREADS_URL } from '../data/products';
import { PlusCrossGlyph } from './Icons';

export function FaqSection() {
  const { t } = useLanguage();
  return (
    <section id="faq" className="section grid gap-8 lg:grid-cols-[0.8fr_1.25fr] lg:gap-14">
      <div>
        <h2 className="section-title">{t.faq.title}</h2>
        <p className="section-lead">
          {t.faq.contactLabel}{' '}
          <a href={STUDIO_THREADS_URL} target="_blank" rel="noopener noreferrer" className="text-link">
            @{STUDIO_THREADS_HANDLE}
          </a>
        </p>
        <p className="mt-3">
          <a href={ABOUT_PATH} className="text-link">
            {t.footer.aboutLink}
          </a>
        </p>
      </div>
      <div className="faq">
        {t.faq.items.map((item) => (
          <details key={item.q} name="faq">
            <summary>
              {item.q}
              <PlusCrossGlyph size={14} />
            </summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
