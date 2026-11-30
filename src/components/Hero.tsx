import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { STORE_URL } from '../data/content';
import { usePrefersReducedMotion } from '../hooks/useScrollProgress';

export function Hero() {
  const { t } = useLanguage();
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="hero"
      className="relative mx-auto flex max-w-[920px] flex-col items-center px-4 pb-8 pt-24 text-center sm:px-6 sm:pb-12 sm:pt-32"
    >
      {/* Direct sculptural headline — zero AI eyebrow kicker above H1 */}
      <motion.h1
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="font-editorial text-[clamp(36px,6.2vw,68px)] font-extrabold leading-[1.03] text-ivory"
      >
        {t.hero.h1a}
        <span className="text-gold-bright">{t.hero.h1accent}</span>
        {t.hero.h1b}
      </motion.h1>

      <motion.p
        initial={reducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.58, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        className="mt-5 max-w-[60ch] text-[16px] leading-[1.68] text-stone sm:text-[18px]"
      >
        {t.hero.sub}
      </motion.p>

      {/* Tactile Liquid-Glass Catalog Status Pill (links straight to collection) */}
      <motion.a
        href="#products"
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.56, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
        className="liquid-glass-subtle btn-press mt-7 inline-flex min-h-[44px] items-center gap-3 rounded-full px-5 py-2.5 text-[13.5px] font-medium tabular-nums text-ivory hover:text-gold-bright sm:text-[14.5px]"
      >
        <span className="mint-live-dot h-2 w-2 shrink-0 rounded-full bg-mint" aria-hidden="true" />
        <span>{t.hero.pillText}</span>
      </motion.a>

      {/* Specific Primary & Secondary Actions */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.56, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="mt-7 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row"
      >
        <a
          href="#products"
          className="btn-press inline-flex min-h-[48px] items-center justify-center rounded-xl bg-gold px-7 text-[15px] font-semibold text-[#140F05] hover:bg-gold-bright"
        >
          {t.hero.primary}
        </a>
        <a
          href={`${STORE_URL}/l/creator-starter-pack`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-press inline-flex min-h-[48px] items-center justify-center rounded-xl border border-white/16 bg-white/[0.03] px-7 text-[15px] font-semibold text-ivory hover:border-white/32 hover:bg-white/[0.06]"
        >
          {t.hero.secondary}
        </a>
      </motion.div>

      <p className="mt-4 text-[12.5px] text-stone-dim">{t.hero.trust}</p>
    </section>
  );
}
