import { useLanguage } from '../context/LanguageContext';
import { STORE_URL } from '../data/content';

export function ValueCompareSection() {
  const { t } = useLanguage();

  return (
    <section className="relative border-t border-white/[0.07] py-16 sm:py-24">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        {/* Bold Typographic Real-Math Price Comparison */}
        <div className="mx-auto max-w-[960px] text-center">
          <h2 className="font-editorial text-[clamp(28px,5vw,56px)] font-extrabold leading-[1.09] text-ivory">
            <span className="block text-stone-dim">{t.valueCompare.separateLine}</span>
            <span className="mt-2 block">
              {t.valueCompare.vaultLineBefore}
              <span className="whitespace-nowrap text-gold-bright">
                {t.valueCompare.vaultLinePrice}
              </span>
              {t.valueCompare.vaultLineAfter}
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-[56ch] text-[16px] leading-[1.68] text-stone sm:text-[18px]">
            {t.valueCompare.sub}
          </p>
        </div>

        {/* 2-Column Studio Standards Card */}
        <div className="anodized-surface mt-14 grid gap-8 rounded-[28px] p-6 sm:p-10 lg:mt-16 lg:grid-cols-[0.95fr_1.15fr] lg:items-center lg:gap-12 lg:p-12">
          <div>
            <h3 className="font-editorial text-[clamp(28px,4.2vw,46px)] font-extrabold leading-[1.06] text-ivory">
              {t.valueCompare.standardsTitle}
            </h3>
            <p className="mt-4 max-w-[44ch] text-[15.5px] leading-[1.68] text-stone">
              {t.valueCompare.standardsBody}
            </p>
            <div className="mt-7">
              <a
                href={`${STORE_URL}/l/all-access-mega-vault`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex min-h-[46px] items-center justify-center rounded-xl bg-gold px-6 text-[14.5px] font-semibold text-[#140F05] hover:bg-gold-bright"
              >
                {t.collection.getAccess} · $55
              </a>
            </div>
          </div>

          <ol className="space-y-3">
            {t.valueCompare.standards.map((point, idx) => (
              <li
                key={point}
                className="flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-obsidian/70 px-4 py-4 text-[14.5px] leading-relaxed text-ivory/90 sm:px-5"
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gold/18 font-mono text-[12.5px] font-bold tabular-nums text-gold-bright">
                  {idx + 1}
                </span>
                <span>{point}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
