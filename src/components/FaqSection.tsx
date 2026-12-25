import { useLanguage } from '../context/LanguageContext';
import { STUDIO_EMAIL } from '../data/products';
import { PlusCrossGlyph } from './Icons';

export function FaqSection() {
  const { t } = useLanguage();
  return (
    <section id="faq" className="section grid gap-8 lg:grid-cols-[0.8fr_1.25fr] lg:gap-14">
      <div>
        <h2 className="section-title">{t.faq.title}</h2>
        <p className="section-lead">{t.faq.body}</p>
        <p className="mt-4 text-[15px] text-stone-dim">
          {t.faq.contactLabel}:{' '}
          <a href={`mailto:${STUDIO_EMAIL}`} className="text-link">
            {STUDIO_EMAIL}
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
