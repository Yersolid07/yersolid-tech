import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useViewMode } from '../context/ViewModeContext';
import { STORE_URL, type Lang } from '../data/content';
import { useDialogFocusTrap } from '../hooks/useScrollProgress';
import { CloseGlyph, MenuGlyph } from './Icons';

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const { mode, setMode } = useViewMode();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const drawerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  useDialogFocusTrap(menuOpen, drawerRef, closeMenu);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const navLinks = [
    { href: '#products', label: t.nav.products },
    { href: '#deck', label: t.nav.deck },
    { href: '#xray', label: t.nav.xray },
    { href: '#license', label: t.nav.license },
    { href: '#faq', label: t.nav.faq },
  ];

  const handleLangChange = (next: Lang) => {
    setLang(next);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#140F05]"
      >
        {t.nav.skipToContent}
      </a>

      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-3.5">
        <div
          className={`relative mx-auto flex h-14 items-center justify-between gap-2 overflow-hidden transition-[max-width,background-color,box-shadow,border-radius,padding] duration-300 ease-[var(--ease-apple)] sm:gap-3 ${
            scrolled
              ? 'liquid-glass max-w-[1040px] rounded-2xl px-3 sm:px-5'
              : 'max-w-[1160px] rounded-2xl border border-transparent bg-transparent px-1 sm:px-2'
          }`}
        >
          {/* Brand mark */}
          <a
            href="#hero"
            className="flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl px-1 transition-opacity duration-200 hover:opacity-90 sm:gap-2.5 sm:px-1.5"
            aria-label="Yersolid Studio"
          >
            <img
              src="/assets/logo.jpg"
              alt="Yersolid Studio monogram"
              width={32}
              height={32}
              className="media-frame h-8 w-8 shrink-0 rounded-full object-cover"
            />
            <span
              translate="no"
              className="font-editorial whitespace-nowrap text-[17.5px] font-bold leading-none tracking-[-0.02em] text-ivory sm:text-[19px]"
            >
              Yersolid Studio
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[40px] items-center rounded-lg px-3.5 text-[13.5px] font-medium text-stone transition-colors duration-200 hover:bg-white/[0.06] hover:text-ivory"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Desktop Studio / Classic Switcher */}
            <div
              className="relative hidden items-center rounded-xl border border-white/10 bg-white/[0.04] p-1 sm:inline-flex"
              role="group"
              aria-label={t.nav.viewGroupLabel}
            >
              {(['studio', 'classic'] as const).map((viewId) => {
                const active = mode === viewId;
                return (
                  <button
                    key={viewId}
                    type="button"
                    onClick={() => setMode(viewId)}
                    aria-pressed={active}
                    className={`btn-press relative isolate min-h-[34px] rounded-lg px-2.5 text-[12px] font-semibold transition-colors duration-200 ${
                      active ? 'text-[#140F05]' : 'text-stone hover:text-ivory'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="classic-view-pill"
                        transition={{ type: 'spring', duration: 0.36, bounce: 0.1 }}
                        className="absolute inset-0 z-0 rounded-lg bg-gold"
                      />
                    )}
                    <span className="relative z-10">
                      {viewId === 'studio' ? t.nav.viewStudio : t.nav.viewClassic}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Mobile 1-tap switch into 3D Studio Room */}
            <button
              type="button"
              onClick={() => setMode('studio')}
              className="btn-press inline-flex min-h-[40px] items-center rounded-xl border border-gold/40 bg-gold/15 px-3 text-[12px] font-semibold text-gold-bright hover:bg-gold hover:text-[#140F05] sm:hidden"
            >
              {t.nav.viewStudio}
            </button>

            {/* Bilingual switcher (desktop/tablet; also available inside mobile drawer) */}
            <div
              className="relative hidden items-center rounded-xl border border-white/10 bg-white/[0.04] p-1 sm:inline-flex"
              role="group"
              aria-label="Language"
            >
              {(['en', 'id'] as const).map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleLangChange(code)}
                    aria-pressed={active}
                    className={`relative isolate min-h-[34px] min-w-[36px] rounded-lg px-2 text-[11.5px] font-semibold uppercase tracking-[0.12em] transition-colors duration-200 sm:min-w-[38px] sm:px-2.5 ${
                      active ? 'text-[#140F05]' : 'text-stone hover:text-ivory'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="lang-pill"
                        transition={{ type: 'spring', duration: 0.36, bounce: 0.1 }}
                        className="absolute inset-0 z-0 rounded-lg bg-gold"
                      />
                    )}
                    <span className="relative z-10">{code}</span>
                  </button>
                );
              })}
            </div>

            {/* Store CTA */}
            <a
              href={STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press hidden min-h-[40px] items-center rounded-xl bg-ivory px-4 text-[13.5px] font-semibold text-obsidian hover:bg-gold-bright md:inline-flex"
            >
              {t.nav.cta}
            </a>

            {/* Labeled mobile menu trigger */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              className="btn-press inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/14 bg-white/[0.05] px-3 text-[13px] font-medium text-ivory hover:border-white/28 lg:hidden"
            >
              {menuOpen ? <CloseGlyph size={15} /> : <MenuGlyph size={15} />}
              <span>{menuOpen ? t.nav.close : t.nav.menu}</span>
            </button>
          </div>

          {/* Hairline gold scroll progress thread */}
          <motion.span
            aria-hidden="true"
            style={{ scaleX, transformOrigin: '0% 50%' }}
            className={`pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-gold transition-opacity duration-300 ${
              scrolled ? 'opacity-90' : 'opacity-0'
            }`}
          />
        </div>
      </header>

      {/* Mobile Optical-Glass Drawer */}
      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={t.nav.menu}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-obsidian/72 backdrop-blur-md lg:hidden"
            onClick={closeMenu}
          >
            <motion.nav
              ref={drawerRef}
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass mx-3 mt-20 max-h-[80dvh] overflow-y-auto overscroll-contain rounded-2xl p-4 sm:mx-5"
              aria-label="Mobile navigation"
            >
              <ul className="flex flex-col gap-1">
                {navLinks.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={closeMenu}
                      className="flex min-h-[48px] items-center justify-between rounded-xl px-4 text-[16px] font-medium text-ivory transition-colors hover:bg-white/[0.07]"
                    >
                      <span>{item.label}</span>
                      <span className="h-1.5 w-1.5 rounded-full bg-gold/70" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-4">
                <div
                  className="inline-flex items-center rounded-xl border border-white/10 bg-white/[0.04] p-1"
                  role="group"
                  aria-label={t.nav.viewGroupLabel}
                >
                  {(['studio', 'classic'] as const).map((viewId) => {
                    const active = mode === viewId;
                    return (
                      <button
                        key={viewId}
                        type="button"
                        onClick={() => {
                          closeMenu();
                          setMode(viewId);
                        }}
                        aria-pressed={active}
                        className={`min-h-[38px] rounded-lg px-3 text-[12.5px] font-semibold ${
                          active ? 'bg-gold text-[#140F05]' : 'text-stone hover:text-ivory'
                        }`}
                      >
                        {viewId === 'studio' ? t.nav.viewStudio : t.nav.viewClassic}
                      </button>
                    );
                  })}
                </div>
                <div
                  className="inline-flex items-center rounded-xl border border-white/10 bg-white/[0.04] p-1"
                  role="group"
                  aria-label="Language"
                >
                  {(['en', 'id'] as const).map((code) => {
                    const active = lang === code;
                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => handleLangChange(code)}
                        aria-pressed={active}
                        className={`min-h-[38px] min-w-[40px] rounded-lg px-2.5 text-[12px] font-semibold uppercase ${
                          active ? 'bg-gold text-[#140F05]' : 'text-stone hover:text-ivory'
                        }`}
                      >
                        {code}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="mt-3">
                <a
                  href={STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="btn-press flex min-h-[48px] w-full items-center justify-center rounded-xl bg-gold px-5 text-[15px] font-semibold text-[#140F05]"
                >
                  {t.nav.cta}
                </a>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
