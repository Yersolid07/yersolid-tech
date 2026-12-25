import { lazy, Suspense, useEffect } from 'react';
import Lenis from 'lenis';
import { useViewMode } from './context/ViewModeContext';
import { usePrefersReducedMotion } from './hooks/useScrollProgress';

const StudioRoom = lazy(() =>
  import('./components/StudioRoom').then((m) => ({ default: m.StudioRoom }))
);
const ClassicStorefront = lazy(() =>
  import('./components/ClassicStorefront').then((m) => ({ default: m.ClassicStorefront }))
);

function ViewFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-obsidian text-ivory">
      <div className="flex items-center gap-3 rounded-full border border-white/10 bg-carbon/85 px-5 py-2.5 text-[13px] text-stone">
        <span className="mint-live-dot h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
        <span>Yersolid Studio</span>
      </div>
    </div>
  );
}

export default function App() {
  const { mode } = useViewMode();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    // Mobile/touch uses native scrolling: Lenis smooth-wheel adds a second
    // damping layer over the 3D room's own camera damping, which makes the
    // 600vh studio feel heavy and delays scene changes. Native touch is instant.
    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches
      || window.innerWidth < 640;
    if (reducedMotion || isTouch) return;

    const lenis = new Lenis({
      lerp: mode === 'studio' ? 0.095 : 0.08,
      wheelMultiplier: mode === 'studio' ? 0.96 : 0.94,
      touchMultiplier: 1.15,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const handleAnchorClick = (e: MouseEvent) => {
      if (mode !== 'classic') return;
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const dest = document.querySelector(hash);
      if (dest instanceof HTMLElement) {
        e.preventDefault();
        lenis.scrollTo(dest, { offset: -88, duration: 1.1 });
      }
    };

    const handleProgrammaticScroll = (e: Event) => {
      const detail = (e as CustomEvent<{ top: number; immediate?: boolean }>).detail;
      if (!detail || typeof detail.top !== 'number') return;
      lenis.scrollTo(detail.top, {
        immediate: Boolean(detail.immediate),
        force: true,
        duration: 1.15,
      });
    };

    document.addEventListener('click', handleAnchorClick);
    window.addEventListener('ys-scroll-to', handleProgrammaticScroll);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      window.removeEventListener('ys-scroll-to', handleProgrammaticScroll);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reducedMotion, mode]);

  return (
    <Suspense fallback={<ViewFallback />}>
      {mode === 'studio' ? (
        <div className="min-h-screen bg-obsidian text-ivory">
          <StudioRoom />
        </div>
      ) : (
        <ClassicStorefront />
      )}
    </Suspense>
  );
}
