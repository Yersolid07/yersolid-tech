import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import {
  LICENSE_MATRIX_ROWS,
  LICENSE_TIERS,
  STORE_URL,
  STUDIO_EMAIL,
  type LicenseTier,
} from '../data/content';
import { CheckGlyph, MinusGlyph } from './Icons';

export function LicenseSection() {
  const { lang, t } = useLanguage();
  const [selectedId, setSelectedId] = useState<LicenseTier['id']>('commercial');

  const selectedTier =
    LICENSE_TIERS.find((tier) => tier.id === selectedId) ?? LICENSE_TIERS[1];

  return (
    <section
      id="license"
      className="relative border-t border-white/[0.07] bg-carbon/55 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        {/* Top Asymmetric Split — heading leads directly with zero eyebrow kicker */}
        <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-12">
          <div>
            <h2 className="font-editorial text-[clamp(30px,4.5vw,50px)] font-extrabold leading-[1.04] tracking-[-0.03em] text-ivory">
              {t.license.title}
            </h2>
            <p className="mt-4 max-w-[46ch] text-[15.5px] leading-[1.68] text-stone">
              {t.license.body}
            </p>

            {/* Tier Selector Tabs */}
            <div
              className="mt-8 grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-obsidian/80 p-1.5"
              role="tablist"
              aria-label={t.license.tag}
            >
              {LICENSE_TIERS.map((tier) => {
                const active = tier.id === selectedId;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedId(tier.id)}
                    className={`btn-press relative isolate min-h-[46px] rounded-xl px-2 text-[13px] font-semibold transition-colors sm:text-[13.5px] ${
                      active ? 'text-[#140F05]' : 'text-stone hover:text-ivory'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="license-tier-pill"
                        transition={{ type: 'spring', duration: 0.36, bounce: 0.1 }}
                        className="absolute inset-0 z-0 rounded-xl bg-gold"
                      />
                    )}
                    <span className="relative z-10">{tier.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Tier Architecture Panel */}
          <div className="anodized-surface rounded-3xl p-6 sm:p-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selectedTier.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-white/10 pb-5">
                  <div>
                    <h3 className="font-editorial text-[30px] font-bold leading-none tracking-[-0.02em] text-ivory">
                      {selectedTier.name}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] font-medium text-gold">
                      {selectedTier.tierLabel[lang]}
                    </p>
                  </div>
                  <a
                    href={
                      selectedTier.id === 'plr'
                        ? `${STORE_URL}/l/all-access-mega-vault`
                        : '#products'
                    }
                    target={selectedTier.id === 'plr' ? '_blank' : undefined}
                    rel={selectedTier.id === 'plr' ? 'noopener noreferrer' : undefined}
                    className="btn-press inline-flex min-h-[44px] items-center rounded-xl bg-ivory px-4 text-[13.5px] font-semibold text-obsidian hover:bg-gold-bright"
                  >
                    {selectedTier.cta[lang]}
                  </a>
                </div>

                <p className="mt-5 text-[15.5px] leading-[1.65] text-ivory/90">
                  {selectedTier.summary[lang]}
                </p>

                <ul className="mt-5 space-y-3">
                  {selectedTier.rights[lang].map((right) => (
                    <li
                      key={right}
                      className="flex items-start gap-3 text-[14.5px] leading-relaxed text-stone"
                    >
                      <CheckGlyph size={15} className="mt-1 shrink-0 text-mint" />
                      <span>{right}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 rounded-2xl border border-white/[0.08] bg-obsidian/65 px-4 py-3 text-[13px] leading-relaxed text-stone-dim">
                  {selectedTier.restrictions[lang]}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Structured Rights Comparison Matrix — spacious 4-col fit even on 390px mobile */}
        <div className="anodized-surface mt-12 overflow-hidden rounded-3xl">
          <div className="border-b border-white/[0.08] px-4 py-4 sm:px-7">
            <h3 className="text-[14px] font-semibold tracking-[0.04em] text-ivory">
              {t.license.matrixHeading}
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full table-fixed text-left text-[13px] sm:table-auto sm:text-[14px]">
              <thead>
                <tr className="border-b border-white/[0.08] text-[10px] uppercase tracking-[0.08em] text-stone-dim sm:text-[12px] sm:tracking-[0.14em]">
                  <th scope="col" className="w-[46%] px-3.5 py-3.5 font-semibold sm:w-auto sm:px-7">
                    {t.license.capabilityCol}
                  </th>
                  {LICENSE_TIERS.map((tier) => (
                    <th
                      key={tier.id}
                      scope="col"
                      className={`w-[18%] px-2 py-3.5 text-center font-semibold sm:w-auto sm:px-4 ${
                        tier.id === selectedId ? 'text-gold-bright' : 'text-stone'
                      }`}
                    >
                      <span className="sm:hidden">
                        {tier.id === 'personal' ? 'Pers.' : tier.id === 'commercial' ? 'Comm.' : 'PLR'}
                      </span>
                      <span className="hidden sm:inline">{tier.name}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {LICENSE_MATRIX_ROWS.map((row) => (
                  <tr key={row.capability.en} className="transition-colors hover:bg-white/[0.025]">
                    <td className="px-3.5 py-3.5 leading-snug text-ivory/90 sm:px-7">
                      {row.capability[lang]}
                    </td>
                    {(['personal', 'commercial', 'plr'] as const).map((col) => {
                      const allowed = row[col];
                      return (
                        <td key={col} className="px-2 py-3.5 text-center sm:px-4">
                          <span className="inline-flex items-center justify-center">
                            {allowed ? (
                              <>
                                <CheckGlyph size={16} className="text-mint" />
                                <span className="sr-only">{t.license.included}</span>
                              </>
                            ) : (
                              <>
                                <MinusGlyph size={16} className="text-stone-dim/60" />
                                <span className="sr-only">{t.license.notIncluded}</span>
                              </>
                            )}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-7 text-center text-[13.5px] leading-relaxed text-stone-dim">
          {t.license.footerLead}{' '}
          <a
            href={`mailto:${STUDIO_EMAIL}`}
            className="font-medium text-gold underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold-bright hover:decoration-gold-bright"
          >
            {STUDIO_EMAIL}
          </a>
        </p>
      </div>
    </section>
  );
}
