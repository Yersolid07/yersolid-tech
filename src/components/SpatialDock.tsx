import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export function SpatialDock() {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState<string>('hero');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = t.dock.chapters.map((c) => c.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: 0.01 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [t.dock.chapters]);

  if (!visible) return null;

  return (
    <nav
      aria-label={t.dock.label}
      className="liquid-glass fixed bottom-5 right-5 z-40 hidden items-center gap-1 rounded-2xl p-1.5 xl:flex"
    >
      {t.dock.chapters.map((chapter) => {
        const active = activeId === chapter.id;
        return (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            aria-current={active ? 'location' : undefined}
            className={`btn-press relative isolate inline-flex min-h-[36px] items-center rounded-xl px-3 text-[11.5px] font-semibold uppercase tracking-[0.12em] transition-colors duration-200 ${
              active
                ? 'text-[#140F05]'
                : 'text-stone hover:bg-white/[0.06] hover:text-ivory'
            }`}
          >
            {active && (
              <motion.span
                layoutId="dock-active-pill"
                transition={{ type: 'spring', duration: 0.36, bounce: 0.1 }}
                className="absolute inset-0 z-0 rounded-xl bg-gold"
              />
            )}
            <span className="relative z-10">{chapter.short}</span>
          </a>
        );
      })}
    </nav>
  );
}
