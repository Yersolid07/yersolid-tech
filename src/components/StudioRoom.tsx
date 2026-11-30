import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useViewMode } from '../context/ViewModeContext';
import {
  DESK_ARTIFACTS,
  LICENSE_MATRIX_ROWS,
  LICENSE_TIERS,
  PRODUCTS,
  STORE_URL,
  STUDIO_EMAIL,
  STUDIO_THREADS_HANDLE,
  STUDIO_THREADS_URL,
  type LicenseTier,
  type ProductCategory,
} from '../data/content';
import {
  evaluateStudioPose,
  STUDIO_SCENE_STOPS,
  type StudioCameraPose,
} from '../data/studioPose';
import { useDialogFocusTrap, usePrefersReducedMotion } from '../hooks/useScrollProgress';
import { isWebGLAvailable, WebGLErrorBoundary } from './WebGLErrorBoundary';
import { XRayInteractive, type XRayTab } from './XRayInteractive';
import { CheckGlyph, CloseGlyph, ExternalGlyph, InspectLensGlyph, MinusGlyph } from './Icons';

const StudioRoomScene3D = lazy(() =>
  import('./StudioRoomScene3D').then((m) => ({ default: m.StudioRoomScene3D }))
);

const SHORT_PRODUCT_LABELS: Record<string, string> = {
  'all-access-mega-vault': 'All-Access Vault',
  'canva-journals-vault': 'Canva Vault',
  'notion-life-os': 'Notion OS',
  'finance-sheets-suite': 'Finance Sheets',
  'kids-science-storybooks': 'Storybooks',
  'creator-starter-pack': 'Free Starter',
  'ai-prompt-systems': 'AI Prompts',
};

const XRAY_TAB_FOR_SLUG: Record<string, XRayTab> = {
  'ai-prompt-systems': 'prompts',
  'finance-sheets-suite': 'sheets',
  'notion-life-os': 'notion',
  'all-access-mega-vault': 'notion',
};

export function StudioRoom() {
  const { lang, setLang, t } = useLanguage();
  const { setMode, initialSceneIndex } = useViewMode();
  const reducedMotion = usePrefersReducedMotion();

  const initialP: number =
    initialSceneIndex !== null
      ? STUDIO_SCENE_STOPS[initialSceneIndex] ?? 0
      : 0;

  const containerRef = useRef<HTMLDivElement>(null);
  const targetPRef = useRef<number>(initialP);
  const smoothPRef = useRef<number>(initialP);
  const sceneIndexRef = useRef(initialSceneIndex ?? 0);
  const poseRef = useRef<StudioCameraPose>(evaluateStudioPose(initialP));
  const pointerRef = useRef({ x: 0, y: 0 });
  const inspectorRef = useRef<HTMLDivElement>(null);
  const overlayModalRef = useRef<HTMLDivElement>(null);
  const deepLinkLockedRef = useRef<boolean>(initialSceneIndex !== null);

  const [activeScene, setActiveScene] = useState<number>(initialSceneIndex ?? 0);
  const [hoverInteractive, setHoverInteractive] = useState(false);
  const canWebGL = isWebGLAvailable();

  const [drawerCategory, setDrawerCategory] = useState<ProductCategory>('all');
  const [selectedProductSlug, setSelectedProductSlug] = useState<string | null>(null);
  const [previewIdx, setPreviewIdx] = useState(0);
  const [selectedLicense, setSelectedLicense] = useState<LicenseTier['id']>('commercial');
  const [selectedFaq, setSelectedFaq] = useState<number | null>(null);

  // Full Classic-parity modals inside Studio Mode
  const [xrayModalTab, setXrayModalTab] = useState<XRayTab | null>(null);
  const [showValueModal, setShowValueModal] = useState(false);
  const [showMatrixModal, setShowMatrixModal] = useState(false);

  const selectedProduct = selectedProductSlug
    ? PRODUCTS.find((p) => p.slug === selectedProductSlug) ?? null
    : null;

  const activeLicenseTier =
    LICENSE_TIERS.find((tier) => tier.id === selectedLicense) ?? LICENSE_TIERS[1];

  const filteredDrawerProducts = useMemo(() => {
    if (drawerCategory === 'all') return PRODUCTS;
    if (drawerCategory === 'code') return [];
    if (drawerCategory === 'bundle') return PRODUCTS.filter((p) => p.kind === 'bundle');
    if (drawerCategory === 'free') return PRODUCTS.filter((p) => p.kind === 'free');
    if (drawerCategory === 'ai') return PRODUCTS.filter((p) => p.kind === 'ai');
    return PRODUCTS.filter((p) => p.kind === 'workspace');
  }, [drawerCategory]);

  const closeProduct = useCallback(() => {
    setSelectedProductSlug(null);
    setPreviewIdx(0);
  }, []);

  const closeOverlayModal = useCallback(() => {
    setXrayModalTab(null);
    setShowValueModal(false);
    setShowMatrixModal(false);
  }, []);

  const hasSecondaryModal = Boolean(xrayModalTab || showValueModal || showMatrixModal);

  useDialogFocusTrap(Boolean(selectedProduct) && !hasSecondaryModal, inspectorRef, closeProduct);
  useDialogFocusTrap(hasSecondaryModal, overlayModalRef, closeOverlayModal);

  const jumpToScene = useCallback(
    (idx: number, instant = false) => {
      const container = containerRef.current;
      if (!container) return;
      const stop = STUDIO_SCENE_STOPS[idx] ?? 0;
      const scrollable = Math.max(1, container.offsetHeight - window.innerHeight);
      const top = container.offsetTop + stop * scrollable + (idx === 0 ? 0 : 2);
      if (instant || reducedMotion) {
        targetPRef.current = stop;
        smoothPRef.current = stop;
        poseRef.current = evaluateStudioPose(stop);
        sceneIndexRef.current = idx;
        setActiveScene(idx);
        window.scrollTo({ top, behavior: 'auto' });
        window.dispatchEvent(new CustomEvent('ys-scroll-to', { detail: { top, immediate: true } }));
      } else {
        deepLinkLockedRef.current = false;
        window.dispatchEvent(new CustomEvent('ys-scroll-to', { detail: { top, immediate: false } }));
      }
    },
    [reducedMotion]
  );

  useLayoutEffect(() => {
    if (initialSceneIndex === null) return;
    jumpToScene(initialSceneIndex, true);
    const t1 = window.setTimeout(() => jumpToScene(initialSceneIndex, true), 50);
    const t2 = window.setTimeout(() => jumpToScene(initialSceneIndex, true), 180);
    const unlock = () => {
      deepLinkLockedRef.current = false;
    };
    window.addEventListener('wheel', unlock, { passive: true, once: true });
    window.addEventListener('touchstart', unlock, { passive: true, once: true });
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener('wheel', unlock);
      window.removeEventListener('touchstart', unlock);
    };
  }, [initialSceneIndex, jumpToScene]);

  // Zero-re-render RAF loop mapping vertical scroll to smooth 5-station camera head-turn
  useEffect(() => {
    let rafId = 0;
    const tick = () => {
      rafId = requestAnimationFrame(tick);
      const locked = deepLinkLockedRef.current;
      const el = containerRef.current;
      if (el && !locked) {
        const rect = el.getBoundingClientRect();
        const scrollable = el.offsetHeight - window.innerHeight;
        if (scrollable > 0) {
          targetPRef.current = Math.min(1, Math.max(0, -rect.top / scrollable));
        }
      }
      const factor = locked || reducedMotion ? 1 : 0.14;
      smoothPRef.current += (targetPRef.current - smoothPRef.current) * factor;
      const nextPose = evaluateStudioPose(smoothPRef.current);
      poseRef.current = nextPose;
      if (nextPose.scene !== sceneIndexRef.current) {
        sceneIndexRef.current = nextPose.scene;
        setActiveScene(nextPose.scene);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  // Pointer tracking for subtle desktop head-turn micro-parallax
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerRef.current.x = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      pointerRef.current.y = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  // Keyboard navigation for gallery slides, scene rail, and FAQ note dismissal
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (selectedProduct && !hasSecondaryModal) {
        const len = selectedProduct.gallery.length;
        if (len > 1 && e.key === 'ArrowRight') {
          e.preventDefault();
          setPreviewIdx((i) => (i + 1) % len);
          return;
        }
        if (len > 1 && e.key === 'ArrowLeft') {
          e.preventDefault();
          setPreviewIdx((i) => (i - 1 + len) % len);
          return;
        }
        return;
      }
      if (hasSecondaryModal) return;
      if (e.key === 'Escape' && selectedFaq !== null) {
        setSelectedFaq(null);
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        if (document.activeElement?.tagName === 'BUTTON') return;
        const next = Math.min(4, sceneIndexRef.current + 1);
        if (next !== sceneIndexRef.current) {
          e.preventDefault();
          jumpToScene(next);
        }
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        if (document.activeElement?.tagName === 'BUTTON') return;
        const prev = Math.max(0, sceneIndexRef.current - 1);
        if (prev !== sceneIndexRef.current) {
          e.preventDefault();
          jumpToScene(prev);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [jumpToScene, selectedFaq, selectedProduct, hasSecondaryModal]);

  const handleOpenProduct = useCallback((slug: string) => {
    setSelectedFaq(null);
    setXrayModalTab(null);
    setShowValueModal(false);
    setShowMatrixModal(false);
    setSelectedProductSlug(slug);
    setPreviewIdx(0);
  }, []);

  const handleSelectFaq = useCallback((idx: number) => {
    setSelectedProductSlug(null);
    setSelectedFaq((cur) => (cur === idx ? null : idx));
  }, []);

  const openXray = useCallback((tab: XRayTab = 'prompts') => {
    setSelectedProductSlug(null);
    setShowValueModal(false);
    setShowMatrixModal(false);
    setXrayModalTab(tab);
  }, []);

  const faqItems = t.faq.items.slice(0, 6);
  const activeFaqItem = selectedFaq !== null ? faqItems[selectedFaq] ?? null : null;

  return (
    <div ref={containerRef} className="relative bg-obsidian" style={{ height: '600vh' }}>
      <div
        className="sticky top-0 h-dvh w-full overflow-hidden bg-obsidian"
        style={{ cursor: hoverInteractive ? 'pointer' : 'default' }}
      >
        {/* Full-Viewport 3D Architectural Studio Room */}
        <div className="absolute inset-0 h-full w-full">
          {canWebGL ? (
            <WebGLErrorBoundary
              fallback={
                <div className="flex h-full w-full flex-col items-center justify-center bg-obsidian px-6 text-center">
                  <p className="font-editorial text-[28px] font-bold text-ivory">
                    Yersolid Studio
                  </p>
                  <p className="mt-3 max-w-md text-[15px] text-stone">
                    {t.hero.sub}
                  </p>
                  <button
                    type="button"
                    onClick={() => setMode('classic')}
                    className="btn-press mt-6 inline-flex min-h-[46px] items-center rounded-xl bg-gold px-6 text-[14px] font-semibold text-[#140F05]"
                  >
                    {t.studioRoom.wallClassicCta}
                  </button>
                </div>
              }
            >
              <Suspense
                fallback={
                  <div className="flex h-full w-full items-center justify-center bg-obsidian">
                    <div className="flex items-center gap-3 rounded-full border border-white/10 bg-carbon/80 px-5 py-2.5 text-[13px] text-stone">
                      <span className="mint-live-dot h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
                      <span>{t.studioRoom.loadingStudio}</span>
                    </div>
                  </div>
                }
              >
                <StudioRoomScene3D
                  poseRef={poseRef}
                  pointerRef={pointerRef}
                  reducedMotion={reducedMotion}
                  lang={lang}
                  selectedLicense={selectedLicense}
                  selectedFaq={selectedFaq}
                  onSelectProduct={handleOpenProduct}
                  onSelectLicense={setSelectedLicense}
                  onSelectFaq={handleSelectFaq}
                  onHoverInteractive={setHoverInteractive}
                />
              </Suspense>
            </WebGLErrorBoundary>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-obsidian px-6 text-center">
              <p className="font-editorial text-[28px] font-bold text-ivory">
                Yersolid Studio
              </p>
              <p className="mt-3 max-w-md text-[15px] text-stone">
                {t.hero.sub}
              </p>
              <button
                type="button"
                onClick={() => setMode('classic')}
                className="btn-press mt-6 inline-flex min-h-[46px] items-center rounded-xl bg-gold px-6 text-[14px] font-semibold text-[#140F05]"
              >
                {t.studioRoom.wallClassicCta}
              </button>
            </div>
          )}
        </div>

        {/* Subtle Edge Vignette for HUD Readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at center, transparent 54%, rgba(5, 7, 13, 0.56) 100%)',
          }}
        />

        {/* ==================== TOP STUDIO HEADER + MOBILE STATION BAR ==================== */}
        <header className="absolute inset-x-0 top-0 z-30 px-3 pt-2.5 sm:px-5 sm:pt-4">
          <div className="mx-auto flex h-12 max-w-[1280px] items-center justify-between gap-2 sm:h-13">
            {/* Brand Mark (returns to Desk) */}
            <button
              type="button"
              onClick={() => jumpToScene(0)}
              className="flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl px-1 text-left transition-opacity hover:opacity-90 sm:gap-2.5 sm:px-1.5"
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
                className="font-editorial whitespace-nowrap text-[16px] font-bold leading-none tracking-[-0.02em] text-ivory sm:text-[19px]"
              >
                Yersolid Studio
              </span>
            </button>

            {/* Right Controls: Studio | Classic + X-Ray + EN | ID + Vault */}
            <div className="flex items-center gap-1.5 sm:gap-2.5">
              <div
                className="liquid-glass-subtle relative inline-flex items-center rounded-xl p-1"
                role="group"
                aria-label={t.nav.viewGroupLabel}
              >
                {(['studio', 'classic'] as const).map((viewId) => {
                  const active = viewId === 'studio';
                  return (
                    <button
                      key={viewId}
                      type="button"
                      onClick={() => setMode(viewId)}
                      aria-pressed={active}
                      className={`btn-press relative isolate min-h-[34px] rounded-lg px-2.5 text-[12px] font-semibold transition-colors sm:px-3.5 sm:text-[12.5px] ${
                        active ? 'text-[#140F05]' : 'text-stone hover:text-ivory'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="studio-view-pill"
                          transition={{ type: 'spring', duration: 0.34, bounce: 0.1 }}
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

              {/* Desktop Quick X-Ray Button */}
              <button
                type="button"
                onClick={() => openXray('prompts')}
                className="liquid-glass-subtle btn-press hidden min-h-[42px] items-center gap-1.5 rounded-xl px-3.5 text-[12.5px] font-semibold text-gold-bright hover:border-gold/55 lg:inline-flex"
              >
                <InspectLensGlyph size={14} />
                <span>{t.studioRoom.xrayBtn}</span>
              </button>

              {/* Mobile Compact Language Toggle */}
              <button
                type="button"
                onClick={() => setLang(lang === 'en' ? 'id' : 'en')}
                aria-label="Toggle language"
                className="liquid-glass-subtle btn-press inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-xl px-2.5 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-gold-bright sm:hidden"
              >
                {lang.toUpperCase()}
              </button>

              {/* Desktop/Tablet EN | ID Toggle */}
              <div
                className="liquid-glass-subtle relative hidden items-center rounded-xl p-1 sm:inline-flex"
                role="group"
                aria-label="Language"
              >
                {(['en', 'id'] as const).map((code) => {
                  const active = lang === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLang(code)}
                      aria-pressed={active}
                      className={`relative isolate min-h-[34px] min-w-[36px] rounded-lg px-2 text-[11.5px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                        active ? 'text-[#140F05]' : 'text-stone hover:text-ivory'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="studio-lang-pill"
                          transition={{ type: 'spring', duration: 0.34, bounce: 0.1 }}
                          className="absolute inset-0 z-0 rounded-lg bg-gold"
                        />
                      )}
                      <span className="relative z-10">{code}</span>
                    </button>
                  );
                })}
              </div>

              {/* Desktop Direct Vault CTA */}
              <a
                href={`${STORE_URL}/l/all-access-mega-vault`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press hidden min-h-[42px] items-center gap-1.5 rounded-xl bg-ivory px-4 text-[13px] font-semibold text-obsidian hover:bg-gold-bright md:inline-flex"
              >
                <span className="tabular-nums">{t.studioRoom.openVault}</span>
                <ExternalGlyph size={13} />
              </a>
            </div>
          </div>

          {/* Mobile Horizontal 5-Station Tap Bar (zero thumb strain, >= 38px targets) */}
          <nav
            aria-label={t.studioRoom.jumpLabel}
            className="mx-auto mt-2 grid max-w-[440px] grid-cols-5 gap-1 rounded-xl border border-white/10 bg-obsidian/75 p-1 backdrop-blur-md sm:hidden"
          >
            {t.studioRoom.scenes.map((label, idx) => {
              const active = activeScene === idx;
              return (
                <button
                  key={`m-${label}`}
                  type="button"
                  onClick={() => jumpToScene(idx)}
                  aria-current={active ? 'step' : undefined}
                  className={`btn-press min-h-[36px] truncate rounded-lg px-1 text-[11px] font-semibold transition-colors ${
                    active ? 'bg-gold text-[#140F05]' : 'text-stone hover:text-ivory'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </nav>
        </header>

        {/* ==================== DESKTOP/TABLET RIGHT-EDGE CHAPTER RAIL ==================== */}
        <nav
          aria-label={t.studioRoom.jumpLabel}
          className="absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-end gap-2.5 sm:flex sm:right-5"
        >
          {t.studioRoom.scenes.map((label, idx) => {
            const active = activeScene === idx;
            return (
              <button
                key={label}
                type="button"
                onClick={() => jumpToScene(idx)}
                aria-label={label}
                aria-current={active ? 'step' : undefined}
                className="group flex min-h-[34px] items-center gap-2.5 rounded-full py-1 pl-2.5 pr-1 text-right transition-colors"
              >
                <span
                  className={`text-[11.5px] font-semibold uppercase tracking-[0.14em] transition-[opacity,color] duration-200 ${
                    active
                      ? 'text-gold-bright opacity-100'
                      : 'text-stone opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
                  }`}
                >
                  {label}
                </span>
                <span
                  className={`block rounded-full transition-[height,background-color,box-shadow] duration-300 ${
                    active
                      ? 'h-7 w-1.5 bg-gold shadow-[0_0_12px_rgba(214,177,107,0.6)]'
                      : 'h-5 w-1.5 bg-white/25 group-hover:bg-white/55'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* ==================== NON-OVERLAPPING BOTTOM DOCK (MOBILE STACK / DESKTOP SPLIT) ==================== */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 flex flex-col gap-2.5 sm:inset-x-7 sm:bottom-7 sm:flex-row sm:items-end sm:justify-between sm:pr-10">
          {/* Bottom-Left Chapter Headline & Cue */}
          <div className="max-w-[440px]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`${lang}-${activeScene}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                <h1 className="font-editorial text-[clamp(30px,5.2vw,62px)] font-extrabold leading-[0.98] tracking-[-0.03em] text-ivory drop-shadow-[0_6px_24px_rgba(0,0,0,0.72)]">
                  {t.studioRoom.scenes[activeScene]}
                </h1>
                <p className="mt-1.5 text-[12.5px] font-medium leading-snug text-ivory/80 sm:mt-2 sm:text-[13.5px]">
                  {t.studioRoom.hints[activeScene]}
                </p>
                {activeScene === 0 && (
                  <p className="mt-1 hidden text-[11.5px] font-medium text-gold-bright/90 sm:block">
                    {t.studioRoom.proofMini}
                  </p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom-Right Contextual Assist Panels (Full Classic Feature Parity) */}
          <div className="pointer-events-auto w-full sm:w-auto sm:max-w-[590px]">
            <AnimatePresence mode="wait" initial={false}>
              {/* Scene 0 (Desk): Accessible 4 Desk Artifacts + Free Starter + Optical X-Ray */}
              {activeScene === 0 && !selectedProduct && (
                <motion.div
                  key="desk-assist"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="liquid-glass rounded-2xl p-2 sm:p-2.5"
                  aria-label={t.studioRoom.deskQuickLabel}
                >
                  <div className="flex flex-wrap items-center gap-1.5">
                    {DESK_ARTIFACTS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleOpenProduct(item.productSlug)}
                        className="btn-press inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 text-[12px] font-semibold text-ivory/90 transition-colors hover:border-gold/50 hover:bg-white/[0.09] sm:px-3"
                      >
                        <span>{SHORT_PRODUCT_LABELS[item.productSlug] ?? item.name}</span>
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => handleOpenProduct('creator-starter-pack')}
                      className="btn-press inline-flex min-h-[38px] items-center rounded-xl border border-mint/40 bg-mint/14 px-2.5 text-[12px] font-semibold text-mint hover:bg-mint hover:text-[#072116] sm:px-3"
                    >
                      {SHORT_PRODUCT_LABELS['creator-starter-pack']}
                    </button>
                    <button
                      type="button"
                      onClick={() => openXray('prompts')}
                      className="btn-press inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-gold/45 bg-gold/16 px-2.5 text-[12px] font-semibold text-gold-bright hover:bg-gold hover:text-[#140F05] sm:px-3"
                    >
                      <InspectLensGlyph size={13} />
                      <span>{t.studioRoom.xrayBtn}</span>
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Scene 1 (Drawer): Full Category Filter + 7 Suite Pills + Honest Code Empty State */}
              {activeScene === 1 && !selectedProduct && (
                <motion.div
                  key="drawer-assist"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="liquid-glass rounded-2xl p-2.5 sm:p-3"
                  aria-label={t.studioRoom.drawerQuickLabel}
                >
                  {/* Category Filter Row */}
                  <div className="mb-2 flex flex-wrap gap-1 border-b border-white/[0.08] pb-2">
                    {t.collection.filters.map((f) => {
                      const active = drawerCategory === f.key;
                      return (
                        <button
                          key={f.key}
                          type="button"
                          onClick={() => setDrawerCategory(f.key)}
                          aria-pressed={active}
                          className={`btn-press min-h-[32px] rounded-lg px-2.5 text-[11px] font-semibold transition-colors ${
                            active
                              ? 'bg-gold text-[#140F05]'
                              : 'bg-white/[0.04] text-stone hover:text-ivory'
                          }`}
                        >
                          {f.label}
                        </button>
                      );
                    })}
                  </div>

                  {filteredDrawerProducts.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {filteredDrawerProducts.map((product) => (
                        <button
                          key={product.slug}
                          type="button"
                          onClick={() => handleOpenProduct(product.slug)}
                          className={`btn-press inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-2.5 text-[12px] font-semibold transition-colors sm:px-3 ${
                            product.featured
                              ? 'border-gold/55 bg-gold/18 text-gold-bright hover:bg-gold hover:text-[#140F05]'
                              : 'border-white/10 bg-white/[0.04] text-ivory/90 hover:border-gold/45 hover:bg-white/[0.09]'
                          }`}
                        >
                          <span>{SHORT_PRODUCT_LABELS[product.slug] ?? product.name}</span>
                          <span className="tabular-nums text-[11px] opacity-75">
                            {product.free ? 'Free' : product.price}
                          </span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-2 px-1 py-1 text-[12px] text-stone">
                      <span className="max-w-[40ch] leading-snug">{t.collection.emptyTitle}</span>
                      <button
                        type="button"
                        onClick={() => setDrawerCategory('all')}
                        className="btn-press min-h-[34px] rounded-lg bg-gold px-3 text-[11.5px] font-semibold text-[#140F05]"
                      >
                        {t.collection.emptyAction}
                      </button>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Scene 2 (License): Synchronized 3-Tier Switcher + Full 6-Row Matrix Modal Trigger */}
              {activeScene === 2 && !selectedProduct && (
                <motion.div
                  key="license-assist"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="liquid-glass w-full rounded-2xl p-3.5 sm:w-[400px] sm:p-4"
                >
                  <div
                    className="grid grid-cols-3 gap-1 rounded-xl border border-white/10 bg-obsidian/70 p-1"
                    role="tablist"
                    aria-label={t.studioRoom.licenseQuickLabel}
                  >
                    {LICENSE_TIERS.map((tier) => {
                      const active = tier.id === selectedLicense;
                      return (
                        <button
                          key={tier.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setSelectedLicense(tier.id)}
                          className={`btn-press relative isolate min-h-[38px] rounded-lg px-2 text-[11.5px] font-semibold transition-colors ${
                            active ? 'text-[#140F05]' : 'text-stone hover:text-ivory'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="studio-license-pill"
                              transition={{ type: 'spring', duration: 0.32, bounce: 0.1 }}
                              className="absolute inset-0 z-0 rounded-lg bg-gold"
                            />
                          )}
                          <span className="relative z-10">{tier.name}</span>
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-2.5 text-[13px] leading-snug text-ivory/90 sm:text-[13.5px]">
                    {activeLicenseTier.summary[lang]}
                  </p>
                  <ul className="mt-2 hidden space-y-1 sm:block">
                    {activeLicenseTier.rights[lang].slice(0, 3).map((r) => (
                      <li key={r} className="flex items-start gap-2 text-[12px] text-stone">
                        <CheckGlyph size={13} className="mt-0.5 shrink-0 text-mint" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <a
                      href={
                        activeLicenseTier.id === 'plr'
                          ? `${STORE_URL}/l/all-access-mega-vault`
                          : STORE_URL
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-press inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-gold px-3 text-[12.5px] font-semibold text-[#140F05] hover:bg-gold-bright"
                    >
                      <span>{activeLicenseTier.cta[lang]}</span>
                      <ExternalGlyph size={12} />
                    </a>
                    <button
                      type="button"
                      onClick={() => setShowMatrixModal(true)}
                      className="btn-press inline-flex min-h-[40px] items-center rounded-xl border border-white/16 bg-white/[0.05] px-3 text-[12px] font-semibold text-ivory hover:border-gold/50 hover:text-gold-bright"
                    >
                      {t.studioRoom.fullMatrixBtn}
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Scene 3 (FAQ): All 6 Clickable Pinned FAQ Pills + Answer Card + Email */}
              {activeScene === 3 && !selectedProduct && (
                <motion.div
                  key="faq-assist"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="liquid-glass w-full rounded-2xl p-3.5 sm:w-[440px] sm:p-4"
                >
                  <div
                    className="flex flex-wrap items-center gap-1.5"
                    role="group"
                    aria-label={t.studioRoom.faqQuickLabel}
                  >
                    {faqItems.map((item, idx) => {
                      const active = selectedFaq === idx;
                      return (
                        <button
                          key={item.q}
                          type="button"
                          onClick={() => handleSelectFaq(idx)}
                          aria-pressed={active}
                          className={`btn-press min-h-[38px] min-w-[40px] rounded-lg border px-2.5 text-[12px] font-semibold tabular-nums transition-colors ${
                            active
                              ? 'border-gold bg-gold text-[#140F05]'
                              : 'border-white/12 bg-white/[0.04] text-ivory/85 hover:border-gold/50'
                          }`}
                        >
                          Q{idx + 1}
                        </button>
                      );
                    })}
                    {activeFaqItem && (
                      <button
                        type="button"
                        onClick={() => setSelectedFaq(null)}
                        aria-label={t.studioRoom.closeNote}
                        className="ml-auto inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 text-stone hover:text-ivory"
                      >
                        <CloseGlyph size={13} />
                      </button>
                    )}
                  </div>

                  {activeFaqItem ? (
                    <div className="mt-2.5 border-t border-white/10 pt-2.5">
                      <h2 className="font-editorial text-[16px] font-bold leading-snug text-ivory sm:text-[17px]">
                        {activeFaqItem.q}
                      </h2>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-stone sm:text-[13px]">
                        {activeFaqItem.a}
                      </p>
                    </div>
                  ) : (
                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[12px] text-stone">
                      <span>{t.faq.contactLabel}:</span>
                      <a
                        href={`mailto:${STUDIO_EMAIL}`}
                        className="font-semibold text-gold-bright underline decoration-gold/40 underline-offset-4"
                      >
                        {STUDIO_EMAIL}
                      </a>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Scene 4 (Wall): Studio Colophon + $145->$55 Value & Standards Sheet + X-Ray */}
              {activeScene === 4 && !selectedProduct && (
                <motion.address
                  key="wall-colophon"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="liquid-glass flex flex-wrap items-center gap-x-3.5 gap-y-2 rounded-2xl p-3 text-[12.5px] not-italic sm:gap-x-4 sm:px-5 sm:py-3.5 sm:text-[13px]"
                >
                  <button
                    type="button"
                    onClick={() => setShowValueModal(true)}
                    className="btn-press inline-flex min-h-[38px] items-center rounded-xl border border-gold/45 bg-gold/14 px-3 text-[12px] font-semibold tabular-nums text-gold-bright hover:bg-gold hover:text-[#140F05]"
                  >
                    {t.studioRoom.valueBtn}
                  </button>
                  <a
                    href={`mailto:${STUDIO_EMAIL}`}
                    className="font-medium text-ivory transition-colors hover:text-gold-bright"
                  >
                    {STUDIO_EMAIL}
                  </a>
                  <a
                    href={STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-ivory transition-colors hover:text-gold-bright"
                  >
                    {t.footer.storeLink}
                  </a>
                  <a
                    href={STUDIO_THREADS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-ivory transition-colors hover:text-gold-bright"
                  >
                    Threads @{STUDIO_THREADS_HANDLE}
                  </a>
                  <a
                    href={`${STORE_URL}/l/all-access-mega-vault`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-gold px-3.5 text-[12.5px] font-semibold text-[#140F05] hover:bg-gold-bright"
                  >
                    <span className="tabular-nums">{t.studioRoom.wallVaultCta}</span>
                    <ExternalGlyph size={12} />
                  </a>
                  <button
                    type="button"
                    onClick={() => setMode('classic')}
                    className="btn-press inline-flex min-h-[38px] items-center rounded-xl border border-white/16 bg-white/[0.05] px-3 text-[12px] font-semibold text-ivory hover:border-gold/55 hover:text-gold-bright"
                  >
                    {t.studioRoom.wallClassicCta}
                  </button>
                </motion.address>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* ==================== LIQUID-GLASS PRODUCT INSPECTOR DIALOG ==================== */}
        <AnimatePresence>
          {selectedProduct && (
            <motion.div
              ref={inspectorRef}
              role="dialog"
              aria-modal="true"
              aria-label={selectedProduct.name}
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="liquid-glass absolute bottom-3 left-3 right-3 z-40 max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain rounded-3xl p-4 shadow-2xl sm:bottom-7 sm:left-auto sm:right-14 sm:w-[440px] sm:p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-editorial text-[22px] font-bold leading-tight tracking-[-0.02em] text-ivory sm:text-[24px]">
                      {selectedProduct.name}
                    </h2>
                    {selectedProduct.comparePrice && (
                      <span className="rounded-lg bg-gold px-2 py-0.5 text-[11.5px] font-bold tabular-nums text-[#140F05]">
                        <span className="mr-1 line-through opacity-60">{selectedProduct.comparePrice}</span>
                        {selectedProduct.price}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[12px] font-medium text-gold-bright">
                    {selectedProduct.tagline[lang]}
                    {selectedProduct.featured ? ` · ${t.collection.saveBadge}` : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeProduct}
                  aria-label={t.deck.close}
                  className="btn-press inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/14 bg-white/[0.05] text-stone hover:border-white/30 hover:text-ivory"
                >
                  <CloseGlyph size={14} />
                </button>
              </div>

              {/* Real Cover & All Internal Previews (up to 5 slides, keyboard ArrowLeft/Right) */}
              <div className="mt-3 overflow-hidden rounded-2xl border border-white/10 bg-obsidian">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={selectedProduct.gallery[previewIdx] ?? selectedProduct.cover}
                    alt={`${selectedProduct.name} preview ${previewIdx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </div>
                {selectedProduct.gallery.length > 1 && (
                  <div className="flex flex-wrap items-center gap-1.5 border-t border-white/[0.08] bg-carbon/90 px-2.5 py-2">
                    {selectedProduct.gallery.map((src, i) => (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setPreviewIdx(i)}
                        className={`min-h-[32px] rounded-lg px-2.5 text-[11px] font-semibold transition-colors ${
                          previewIdx === i
                            ? 'bg-gold text-[#140F05]'
                            : 'bg-white/[0.05] text-stone hover:text-ivory'
                        }`}
                      >
                        {i === 0 ? t.studioRoom.coverLabel : `${t.studioRoom.insideLabel} ${i}`}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <p className="mt-3 text-[13px] leading-relaxed text-stone">
                {selectedProduct.desc[lang]}
              </p>

              <ul className="mt-2.5 space-y-1.5">
                {selectedProduct.features[lang].slice(0, 4).map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-[12px] text-ivory/90">
                    <CheckGlyph size={13} className="mt-0.5 shrink-0 text-mint" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              {XRAY_TAB_FOR_SLUG[selectedProduct.slug] && (
                <button
                  type="button"
                  onClick={() => openXray(XRAY_TAB_FOR_SLUG[selectedProduct.slug])}
                  className="btn-press mt-3 inline-flex min-h-[38px] w-full items-center justify-center gap-2 rounded-xl border border-gold/40 bg-gold/12 px-3 text-[12px] font-semibold text-gold-bright hover:bg-gold/22"
                >
                  <InspectLensGlyph size={14} />
                  <span>{t.studioRoom.openXrayInside}</span>
                </button>
              )}

              <div className="mt-3.5 flex flex-wrap gap-2">
                {selectedProduct.coming ? (
                  <span className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-dashed border-white/20 px-4 text-[13px] font-semibold text-stone">
                    {t.collection.comingSoon}
                  </span>
                ) : selectedProduct.variants ? (
                  selectedProduct.variants.map((v) => {
                    const isComm = v.labelEn === 'Commercial';
                    return (
                      <a
                        key={v.id}
                        href={`${selectedProduct.href}?variant=${encodeURIComponent(v.id)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`btn-press inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl px-3.5 text-[13px] font-semibold tabular-nums ${
                          isComm
                            ? 'bg-gold text-[#140F05] hover:bg-gold-bright'
                            : 'border border-white/16 bg-white/[0.05] text-ivory hover:border-white/32'
                        }`}
                      >
                        <span>
                          {lang === 'id' ? v.labelId : v.labelEn} · {v.price}
                        </span>
                      </a>
                    );
                  })
                ) : (
                  <a
                    href={selectedProduct.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn-press inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 text-[13.5px] font-semibold tabular-nums ${
                      selectedProduct.free
                        ? 'bg-mint text-[#072116] hover:brightness-110'
                        : 'bg-gold text-[#140F05] hover:bg-gold-bright'
                    }`}
                  >
                    <span>
                      {selectedProduct.free
                        ? t.collection.getFree
                        : `${t.collection.getAccess} · ${selectedProduct.price}`}
                    </span>
                    <ExternalGlyph size={13} />
                  </a>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ==================== PARITY OVERLAY MODALS (X-RAY / VALUE / LICENSE MATRIX) ==================== */}
        <AnimatePresence>
          {hasSecondaryModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeOverlayModal}
              className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/78 p-3 backdrop-blur-md sm:p-6"
            >
              <motion.div
                ref={overlayModalRef}
                role="dialog"
                aria-modal="true"
                aria-label={
                  xrayModalTab
                    ? t.studioRoom.xrayModalTitle
                    : showValueModal
                      ? t.studioRoom.valueModalTitle
                      : t.license.matrixHeading
                }
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.97 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="liquid-glass max-h-[88dvh] w-full max-w-[780px] overflow-y-auto overscroll-contain rounded-3xl p-5 shadow-2xl sm:p-7"
              >
                <div className="mb-4 flex items-center justify-between gap-3 border-b border-white/10 pb-3.5">
                  <h2 className="font-editorial text-[22px] font-extrabold leading-tight text-ivory sm:text-[26px]">
                    {xrayModalTab
                      ? t.studioRoom.xrayModalTitle
                      : showValueModal
                        ? t.studioRoom.valueModalTitle
                        : t.license.matrixHeading}
                  </h2>
                  <button
                    type="button"
                    onClick={closeOverlayModal}
                    aria-label={t.deck.close}
                    className="btn-press inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/14 bg-white/[0.05] text-stone hover:text-ivory"
                  >
                    <CloseGlyph size={15} />
                  </button>
                </div>

                {/* Modal A: Optical Clear Liquid-Glass X-Ray Inspector */}
                {xrayModalTab && (
                  <XRayInteractive
                    initialTab={xrayModalTab}
                    compact
                    filterId="ys-liquid-refract-studio"
                    pillLayoutId="xray-tab-pill-studio"
                  />
                )}

                {/* Modal B: Honest $145 vs $55 Value Compare + 4 Studio Standards */}
                {showValueModal && (
                  <div className="space-y-6">
                    <div className="rounded-2xl border border-white/10 bg-obsidian/70 p-5 text-center sm:p-6">
                      <p className="font-editorial text-[clamp(20px,3vw,30px)] font-bold leading-tight text-stone-dim">
                        {t.valueCompare.separateLine}
                      </p>
                      <p className="font-editorial mt-2 text-[clamp(24px,3.6vw,36px)] font-extrabold leading-tight text-ivory">
                        {t.valueCompare.vaultLineBefore}
                        <span className="text-gold-bright">{t.valueCompare.vaultLinePrice}</span>
                        {t.valueCompare.vaultLineAfter}
                      </p>
                      <p className="mx-auto mt-3 max-w-[54ch] text-[13.5px] leading-relaxed text-stone">
                        {t.valueCompare.sub}
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      <h3 className="font-editorial text-[19px] font-bold text-ivory">
                        {t.valueCompare.standardsTitle}
                      </h3>
                      <ol className="space-y-2">
                        {t.valueCompare.standards.map((line, i) => (
                          <li
                            key={line}
                            className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-3 text-[13.5px] leading-relaxed text-ivory/90"
                          >
                            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-gold/40 bg-gold/14 text-[11.5px] font-bold tabular-nums text-gold-bright">
                              {i + 1}
                            </span>
                            <span>{line}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      <a
                        href={`${STORE_URL}/l/all-access-mega-vault`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-press inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-gold px-5 text-[14px] font-semibold text-[#140F05] hover:bg-gold-bright"
                      >
                        <span>{t.studioRoom.openVault}</span>
                        <ExternalGlyph size={14} />
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          closeOverlayModal();
                          setMode('classic');
                        }}
                        className="btn-press inline-flex min-h-[46px] items-center justify-center rounded-xl border border-white/16 bg-white/[0.04] px-5 text-[13.5px] font-semibold text-ivory hover:border-gold/50"
                      >
                        {t.studioRoom.wallClassicCta}
                      </button>
                    </div>
                  </div>
                )}

                {/* Modal C: Full 6-Row Rights Comparison Matrix */}
                {showMatrixModal && (
                  <div>
                    <div className="overflow-x-auto rounded-2xl border border-white/10 bg-obsidian/70">
                      <table className="w-full table-fixed text-left text-[12.5px] sm:table-auto sm:text-[13.5px]">
                        <thead>
                          <tr className="border-b border-white/[0.08] text-[10px] uppercase tracking-[0.08em] text-stone-dim sm:text-[11.5px]">
                            <th scope="col" className="w-[46%] px-3 py-3 font-semibold sm:w-auto sm:px-5">
                              {t.license.capabilityCol}
                            </th>
                            {LICENSE_TIERS.map((tier) => (
                              <th
                                key={tier.id}
                                scope="col"
                                className={`w-[18%] px-2 py-3 text-center font-semibold sm:w-auto sm:px-4 ${
                                  tier.id === selectedLicense ? 'text-gold-bright' : 'text-stone'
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
                            <tr key={row.capability.en}>
                              <td className="px-3 py-3 leading-snug text-ivory/90 sm:px-5">
                                {row.capability[lang]}
                              </td>
                              {(['personal', 'commercial', 'plr'] as const).map((col) => (
                                <td key={col} className="px-2 py-3 text-center sm:px-4">
                                  <span className="inline-flex items-center justify-center">
                                    {row[col] ? (
                                      <>
                                        <CheckGlyph size={15} className="text-mint" />
                                        <span className="sr-only">{t.license.included}</span>
                                      </>
                                    ) : (
                                      <>
                                        <MinusGlyph size={15} className="text-stone-dim/60" />
                                        <span className="sr-only">{t.license.notIncluded}</span>
                                      </>
                                    )}
                                  </span>
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="mt-4 text-center text-[12.5px] text-stone-dim">
                      {t.license.footerLead}{' '}
                      <a
                        href={`mailto:${STUDIO_EMAIL}`}
                        className="font-semibold text-gold underline decoration-gold/40 underline-offset-4"
                      >
                        {STUDIO_EMAIL}
                      </a>
                    </p>
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
