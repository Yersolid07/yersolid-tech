import { useLanguage } from '../context/LanguageContext';
import { LICENSE_MATRIX_ROWS, LICENSE_TIERS } from '../data/copy';
import { STUDIO_EMAIL } from '../data/products';
import { CheckGlyph, MinusGlyph } from './Icons';

export function LicenseMatrix() {
  const { lang, t } = useLanguage();
  return (
    <table className="matrix">
      <caption className="sr-only">{t.license.matrixHeading}</caption>
      <thead>
        <tr>
          <th scope="col">{t.license.capabilityCol}</th>
          {LICENSE_TIERS.map((tier) => (
            <th key={tier.id} scope="col">
              {tier.name[lang]}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {LICENSE_MATRIX_ROWS.map((row) => (
          <tr key={row.capability.en}>
            <th scope="row">{row.capability[lang]}</th>
            {LICENSE_TIERS.map((tier) => (
              <td key={tier.id}>
                {row[tier.id] ? (
                  <CheckGlyph size={18} className="text-mint" />
                ) : (
                  <MinusGlyph size={18} className="text-stone-dim" />
                )}
                <span className="sr-only">{row[tier.id] ? t.license.included : t.license.notIncluded}</span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function LicenseSection() {
  const { t } = useLanguage();
  return (
    <section id="licenses" className="section grid gap-8 lg:grid-cols-[0.8fr_1.25fr] lg:gap-14">
      <div>
        <h2 className="section-title">{t.license.title}</h2>
        <p className="section-lead">{t.license.body}</p>
        <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-stone-dim">
          {t.license.note} {t.license.question}{' '}
          <a href={`mailto:${STUDIO_EMAIL}`} className="text-link">
            {STUDIO_EMAIL}
          </a>
        </p>
      </div>
      <LicenseMatrix />
    </section>
  );
}
