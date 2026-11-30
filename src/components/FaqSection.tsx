import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { STUDIO_EMAIL } from '../data/content';
import { PlusCrossGlyph } from './Icons';

export function FaqSection() {
  const { t } = useLanguage();
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section
      id="faq"
      className="relative border-t border-white/[0.07] py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-[1160px] gap-10 px-4 sm:px-6 lg:grid-cols-[0.76fr_1.24fr] lg:gap-14">
        {/* Sticky Left Column — heading leads directly (no eyebrow kicker) */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-editorial text-[clamp(30px,4.5vw,50px)] font-extrabold leading-[1.05] tracking-[-0.03em] text-ivory">
            {t.faq.title}
          </h2>
          <p className="mt-4 max-w-sm text-[15.5px] leading-[1.68] text-stone">
            {t.faq.body}
          </p>

          <div className="anodized-surface mt-8 rounded-2xl p-5">
            <p className="text-[12px] font-medium text-stone-dim">
              {t.faq.contactLabel}
            </p>
            <a
              href={`mailto:${STUDIO_EMAIL}`}
              className="mt-1.5 inline-block text-[16px] font-semibold text-gold-bright underline decoration-gold/35 underline-offset-4 transition-colors hover:decoration-gold-bright"
            >
              {STUDIO_EMAIL}
            </a>
          </div>
        </div>

        {/* Right Accordion Stack */}
        <div className="space-y-3">
          {t.faq.items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className={`overflow-hidden rounded-2xl border transition-colors duration-250 ease-[var(--ease-apple)] ${
                  isOpen
                    ? 'border-gold/45 bg-carbon-elevated/92'
                    : 'border-white/[0.08] bg-carbon/60 hover:border-white/18'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="text-[15.5px] font-semibold leading-snug text-ivory sm:text-[16.5px]">
                    {item.q}
                  </span>
                  <span
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-[transform,border-color,color] duration-250 ease-[var(--ease-apple)] ${
                      isOpen
                        ? 'rotate-45 border-gold text-gold-bright'
                        : 'border-white/14 text-stone'
                    }`}
                    aria-hidden="true"
                  >
                    <PlusCrossGlyph size={13} />
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-[var(--ease-apple)] ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p
                      className={`px-5 pb-5 text-[14.5px] leading-[1.7] text-stone transition-opacity duration-250 sm:px-6 sm:pb-6 ${
                        isOpen ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
