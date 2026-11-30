import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PauseGlyph, PlayGlyph } from './Icons';

const PLATFORMS = [
  'Notion',
  'Canva',
  'Google Sheets',
  'Microsoft Excel',
  'Gumroad',
  'ChatGPT',
  'Claude',
  'PDF & MP4 Export',
];

export function StudioProofStrip() {
  const { t } = useLanguage();
  const [paused, setPaused] = useState(false);

  return (
    <section className="mx-auto max-w-[1160px] px-4 py-10 sm:px-6 sm:py-14" aria-label="Catalog facts">
      {/* Unified 3-column verifiable catalog strip */}
      <div className="anodized-surface grid divide-y divide-white/[0.08] overflow-hidden rounded-[24px] md:grid-cols-3 md:divide-x md:divide-y-0">
        {t.proofStrip.stats.map((stat) => (
          <div key={stat.value} className="px-6 py-7 sm:px-8 sm:py-8">
            <p className="font-editorial text-[clamp(36px,4.6vw,54px)] font-extrabold leading-none tabular-nums text-ivory">
              {stat.value}
              {stat.suffix && <span className="text-gold-bright">{stat.suffix}</span>}
            </p>
            <p className="mt-3 text-[14.5px] leading-relaxed text-stone">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Masked compatible-platforms marquee with Pause/Resume button (R-39) */}
      <div className="mt-8 flex items-center gap-3">
        <div
          className="tools-marquee-mask relative flex-1 overflow-hidden py-2"
          aria-label={t.proofStrip.toolsLabel}
        >
          <div
            className={`flex w-max items-center whitespace-nowrap ${
              paused ? 'animate-studio-marquee-paused' : 'animate-studio-marquee'
            }`}
          >
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1}
                className="flex items-center gap-12 pr-12 sm:gap-16 sm:pr-16"
              >
                {PLATFORMS.map((platform) => (
                  <li
                    key={`${copy}-${platform}`}
                    className="inline-flex items-center gap-2.5 text-[17px] font-bold tracking-[-0.015em] text-stone/75 transition-colors duration-200 hover:text-ivory sm:text-[20px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-gold/70" aria-hidden="true" />
                    <span>{platform}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? t.proofStrip.resume : t.proofStrip.pause}
          title={paused ? t.proofStrip.resume : t.proofStrip.pause}
          className="btn-press inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-stone hover:border-white/26 hover:text-ivory"
        >
          {paused ? <PlayGlyph /> : <PauseGlyph />}
        </button>
      </div>
    </section>
  );
}
