import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useProduct, useProductLink } from '../context/ProductContext';
import { useTheme } from '../context/ThemeContext';
import { useViewMode } from '../context/ViewModeContext';
import { buyAction, filterProducts, formatPrice } from '../data/catalog';
import { LICENSE_TIERS, type TierId } from '../data/copy';
import { findProduct, STARTER_SLUG, STUDIO_EMAIL, VAULT_SLUG, type ProductCategory } from '../data/products';
import { evaluateStudioPose, STUDIO_SCENE_STOPS } from '../data/studioPose';
import { useAfterFirstPaint, usePrefersReducedMotion } from '../hooks/useMedia';
import { FilterChips } from './Catalog';
import { Dialog } from './Dialog';
import { Header } from './Header';
import { CheckGlyph, ExternalGlyph, PlusCrossGlyph } from './Icons';
import { LicenseMatrix } from './LicenseSection';
import { ProductPicture } from './ProductPicture';
import { VaultReceipt } from './VaultSection';
import { isWebGLAvailable, WebGLErrorBoundary } from './WebGLErrorBoundary';

const StudioRoomScene3D = lazy(() =>
  import('./StudioRoomScene3D').then((m) => ({ default: m.StudioRoomScene3D }))
);

const LAST_SCENE = STUDIO_SCENE_STOPS.length - 1;

function RoomFallback() {
  const { t } = useLanguage();
  const { setMode } = useViewMode();
  return (
    <div className="grid h-full place-items-center px-6">
      <div className="max-w-[52ch]">
        <h1 className="section-title">{t.studioRoom.webglTitle}</h1>
        <p className="section-lead">{t.studioRoom.webglBody}</p>
        <button type="button" onClick={() => setMode('classic')} className="button button-primary mt-6">
          {t.studioRoom.openCatalog}
        </button>
      </div>
    </div>
  );
}

function DeskPanel({ onBrowse }: { onBrowse: () => void }) {
  const { t } = useLanguage();
  const link = useProductLink();
  return (
    <>
      <p className="mt-3 hidden text-[16px] leading-relaxed text-stone min-[860px]:block">{t.hero.sub}</p>
      <div className="mt-4 flex flex-wrap gap-2.5">
        <button type="button" onClick={onBrowse} className="button button-primary grow">
          {t.hero.primary}
        </button>
        <a {...link(STARTER_SLUG)} className="button button-quiet grow">
          {t.hero.secondary}
        </a>
      </div>
    </>
  );
}

function DrawerPanel({
  category,
  onCategory,
  onHighlight,
}: {
  category: ProductCategory;
  onCategory: (next: ProductCategory) => void;
  onHighlight: (slug: string | null) => void;
}) {
  const { lang, t } = useLanguage();
  const link = useProductLink();
  return (
    <>
      <div className="mt-3">
        <FilterChips value={category} onChange={onCategory} />
      </div>
      <ul className="room-products" onPointerLeave={() => onHighlight(null)}>
        {filterProducts(category).map((product) => (
          <li key={product.slug}>
            <a
              {...link(product.slug)}
              onPointerEnter={() => onHighlight(product.slug)}
              onFocus={() => onHighlight(product.slug)}
              onBlur={() => onHighlight(null)}
            >
              <ProductPicture image={product.gallery[0]} alt="" sizes="136px" />
              <span className="flex-1">{product.name}</span>
              <span className="tabular-nums text-stone">
                {product.variants
                  ? t.collection.from(formatPrice(product.price, lang))
                  : formatPrice(product.price, lang)}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

function LicensePanel({
  value,
  onChange,
  onCompare,
  onBrowse,
}: {
  value: TierId;
  onChange: (next: TierId) => void;
  onCompare: () => void;
  onBrowse: () => void;
}) {
  const { lang, t } = useLanguage();
  const link = useProductLink();
  const tier = LICENSE_TIERS.find((item) => item.id === value) ?? LICENSE_TIERS[0];
  return (
    <>
      <div role="group" aria-label={t.studioRoom.tierLabel} className="mt-4 flex gap-2">
        {LICENSE_TIERS.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === value}
            onClick={() => onChange(item.id)}
            className="chip flex-1 justify-center"
          >
            {item.name[lang]}
          </button>
        ))}
      </div>
      <p className="mt-4 text-[16px] leading-relaxed text-ivory">{tier.summary[lang]}</p>
      <ul className="mt-3 space-y-2">
        {tier.rights[lang].map((right) => (
          <li key={right} className="flex gap-2.5 text-[15px] leading-snug text-stone">
            <CheckGlyph size={16} className="mt-0.5 shrink-0 text-mint" />
            {right}
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap gap-2.5">
        {tier.id === 'vault' ? (
          <a {...link(VAULT_SLUG)} className="button button-primary grow">
            {tier.cta[lang]}
          </a>
        ) : (
          <button type="button" onClick={onBrowse} className="button button-primary grow">
            {tier.cta[lang]}
          </button>
        )}
        <button type="button" onClick={onCompare} className="button button-quiet grow">
          {t.studioRoom.fullMatrix}
        </button>
      </div>
    </>
  );
}

function FaqPanel({ value, onChange }: { value: number | null; onChange: (next: number | null) => void }) {
  const { t } = useLanguage();
  const openRef = useRef<HTMLDivElement>(null);

  // A note tapped in the room may be further down this list.
  useEffect(() => {
    openRef.current?.scrollIntoView({ block: 'nearest' });
  }, [value]);

  return (
    <div className="faq mt-2">
      {t.faq.items.map((item, i) => (
        <div key={item.q} ref={value === i ? openRef : undefined}>
          <details open={value === i}>
            <summary
              onClick={(e) => {
                e.preventDefault();
                onChange(value === i ? null : i);
              }}
            >
              {item.q}
              <PlusCrossGlyph size={14} />
            </summary>
            <p>{item.a}</p>
          </details>
        </div>
      ))}
      <p className="pt-4 text-[15px] text-stone">
        {t.faq.contactLabel}:{' '}
        <a href={`mailto:${STUDIO_EMAIL}`} className="text-link">
          {STUDIO_EMAIL}
        </a>
      </p>
    </div>
  );
}

function VaultPanel({ onCompare }: { onCompare: () => void }) {
  const { lang, t } = useLanguage();
  const link = useProductLink();
  const vault = findProduct(VAULT_SLUG);
  if (!vault) return null;
  const action = buyAction(vault, lang);
  return (
    <>
      <p className="mt-3 flex items-baseline gap-3">
        <span className="display text-[40px] tabular-nums">${vault.price}</span>
        <s className="text-[20px] tabular-nums text-stone-dim">${vault.comparePrice}</s>
        <button type="button" onClick={onCompare} className="text-link ml-auto min-h-[44px] text-[15px]">
          {t.studioRoom.compareVault}
        </button>
      </p>
      <p className="mt-1 text-[16px] leading-relaxed text-stone">{t.value.body}</p>
      <div className="mt-5 flex flex-wrap gap-2.5">
        <a href={action.href} target="_blank" rel="noopener noreferrer" className="button button-primary grow">
          {action.label}
          <ExternalGlyph size={15} />
        </a>
        <a {...link(VAULT_SLUG)} className="button button-quiet grow">
          {t.collection.details}
        </a>
      </div>
    </>
  );
}

export function StudioRoom() {
  const { lang, t } = useLanguage();
  const { theme } = useTheme();
  const { initialSceneIndex } = useViewMode();
  const { product, openProduct } = useProduct();
  const reducedMotion = usePrefersReducedMotion();

  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(STUDIO_SCENE_STOPS[initialSceneIndex ?? 0]);
  const pointerRef = useRef({ x: 0, y: 0 });

  const [scene, setScene] = useState(initialSceneIndex ?? 0);
  const [interactive, setInteractive] = useState(false);
  const [category, setCategory] = useState<ProductCategory>('all');
  const [highlighted, setHighlighted] = useState<string | null>(null);
  const [tier, setTier] = useState<TierId>('commercial');
  const [faq, setFaq] = useState<number | null>(null);
  const [modal, setModal] = useState<'matrix' | 'value' | null>(null);
  const [crashed, setCrashed] = useState(false);
  const painted = useAfterFirstPaint();
  // Asking for a WebGL context is slow, so it waits until the text is visible.
  const failed = crashed || (painted && !isWebGLAvailable());

  const visibleSlugs = useMemo(() => filterProducts(category).map((p) => p.slug), [category]);

  const jumpTo = useCallback((index: number, behavior?: ScrollBehavior) => {
    const el = containerRef.current;
    if (!el) return;
    const distance = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.offsetTop + STUDIO_SCENE_STOPS[index] * distance, behavior });
  }, []);

  useLayoutEffect(() => {
    if (initialSceneIndex !== null) jumpTo(initialSceneIndex, 'instant');
  }, [initialSceneIndex, jumpTo]);

  useEffect(() => {
    const sync = () => {
      const el = containerRef.current;
      if (!el) return;
      const distance = Math.max(1, el.offsetHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, (window.scrollY - el.offsetTop) / distance));
      progressRef.current = p;
      setScene(evaluateStudioPose(p).scene);
    };
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    return () => {
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, [failed]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  // Page keys move one place at a time; focused controls keep their own keys.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const idle = document.activeElement === document.body || document.activeElement?.id === 'main-content';
      if (!idle || product || modal) return;
      const step = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }[e.key];
      if (!step) return;
      const next = Math.min(LAST_SCENE, Math.max(0, scene + step));
      if (next === scene) return;
      e.preventDefault();
      jumpTo(next);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [jumpTo, modal, product, scene]);

  const browse = (next: ProductCategory) => {
    setCategory(next);
    jumpTo(1);
  };

  const stations = t.studioRoom.scenes.map((label, i) => (
    <button
      key={label}
      type="button"
      onClick={() => jumpTo(i)}
      aria-current={scene === i ? 'step' : undefined}
      className="nav-link"
    >
      {label}
    </button>
  ));

  if (failed) {
    return (
      <div className="h-dvh">
        <Header overlay onBrandClick={() => window.scrollTo({ top: 0 })} nav={null} />
        <main id="main-content" tabIndex={-1} className="h-full">
          <RoomFallback />
        </main>
      </div>
    );
  }

  const loading = (
    <p role="status" className="room-loading">
      {t.studioRoom.loading}
    </p>
  );

  const panels = [
    <DeskPanel key="desk" onBrowse={() => browse('all')} />,
    <DrawerPanel key="drawer" category={category} onCategory={setCategory} onHighlight={setHighlighted} />,
    <LicensePanel
      key="license"
      value={tier}
      onChange={setTier}
      onCompare={() => setModal('matrix')}
      onBrowse={() => browse('templates')}
    />,
    <FaqPanel key="faq" value={faq} onChange={setFaq} />,
    <VaultPanel key="vault" onCompare={() => setModal('value')} />,
  ];

  return (
    <div ref={containerRef} className="room">
      <div className="room-stage">
        <Header
          overlay
          onBrandClick={() => jumpTo(0)}
          nav={
            <nav aria-label={t.studioRoom.jumpLabel} className="room-nav">
              {stations}
            </nav>
          }
        />
        <nav aria-label={t.studioRoom.jumpLabel} className="room-stations">
          {stations}
        </nav>

        <main id="main-content" tabIndex={-1}>
          <div className="room-panel" data-away={product || modal ? '' : undefined}>
            <div key={scene} className="room-panel-content">
              <h1 className="room-title">{t.studioRoom.titles[scene]}</h1>
              <p className="mt-2 text-[15px] leading-snug text-stone-dim">{t.studioRoom.hints[scene]}</p>
              {panels[scene]}
            </div>
          </div>

          <div
            className="room-canvas"
            role="img"
            aria-label={t.studioRoom.roomLabel}
            style={{ cursor: interactive ? 'pointer' : undefined }}
          >
            <WebGLErrorBoundary fallback={<FailureSignal onFail={() => setCrashed(true)} />}>
              <Suspense fallback={loading}>
                {painted ? (
                  <StudioRoomScene3D
                    progressRef={progressRef}
                    pointerRef={pointerRef}
                    reducedMotion={reducedMotion}
                    lang={lang}
                    theme={theme}
                    visibleSlugs={visibleSlugs}
                    highlightedSlug={product?.slug ?? highlighted}
                    panelSide={product || modal ? 'right' : 'left'}
                    selectedLicense={tier}
                    selectedFaq={faq}
                    onSelectProduct={openProduct}
                    onSelectLicense={setTier}
                    onSelectFaq={(i) => setFaq((current) => (current === i ? null : i))}
                    onHoverInteractive={setInteractive}
                  />
                ) : (
                  loading
                )}
              </Suspense>
            </WebGLErrorBoundary>
          </div>
        </main>
      </div>

      {modal && (
        <Dialog
          label={modal === 'matrix' ? t.license.matrixHeading : t.value.title}
          closeLabel={t.nav.close}
          onClose={() => setModal(null)}
          placement="side"
        >
          <div className="px-4 pb-5 sm:px-7 sm:pb-7">
            <h2 className="display text-[26px]">
              {modal === 'matrix' ? t.license.matrixHeading : t.value.title}
            </h2>
            <div className="mt-5">{modal === 'matrix' ? <LicenseMatrix /> : <VaultReceipt />}</div>
            {modal === 'matrix' && <p className="mt-4 text-[15px] text-stone-dim">{t.license.note}</p>}
          </div>
        </Dialog>
      )}
    </div>
  );
}

/** Lets the room swap to its text fallback when the scene crashes after it has started. */
function FailureSignal({ onFail }: { onFail: () => void }) {
  useEffect(onFail, [onFail]);
  return null;
}
