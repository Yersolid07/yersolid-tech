import { lazy, Suspense, useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { DESK_ARTIFACTS, type DeskArtifact } from '../data/content';
import {
  useDialogFocusTrap,
  useInViewport,
  usePrefersReducedMotion,
} from '../hooks/useScrollProgress';
import { CloseGlyph, ExternalGlyph } from './Icons';
import { isWebGLAvailable, WebGLErrorBoundary } from './WebGLErrorBoundary';

const CommandDeckScene3D = lazy(() =>
  import('./CommandDeckScene3D').then((m) => ({ default: m.CommandDeckScene3D }))
);

function DeckFallbackVisual({
  selectedId,
  onSelect,
}: {
  selectedId: DeskArtifact['id'] | null;
  onSelect: (id: DeskArtifact['id']) => void;
}) {
  return (
    <div className="grid h-full grid-cols-2 gap-3 p-4 sm:p-6">
      {DESK_ARTIFACTS.map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onSelect(item.id)}
          className={`overflow-hidden rounded-2xl border text-left transition-colors ${
            selectedId === item.id ? 'border-gold bg-gold/10' : 'border-white/10 bg-obsidian/70'
          }`}
        >
          <img
            src={item.pages[0]}
            alt={item.name}
            width={600}
            height={360}
            loading="lazy"
            className="aspect-[16/10] w-full object-cover"
          />
          <p className="px-3 py-2 text-[12.5px] font-semibold text-ivory">{item.name}</p>
        </button>
      ))}
    </div>
  );
}

export function CommandDeck() {
  const { lang, t } = useLanguage();
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const inView = useInViewport(canvasWrapRef, '360px 0px');
  const reducedMotion = usePrefersReducedMotion();

  const [selectedId, setSelectedId] = useState<DeskArtifact['id'] | null>(null);
  const [pageIdx, setPageIdx] = useState(0);
  const canWebGL = isWebGLAvailable();

  const selected = DESK_ARTIFACTS.find((item) => item.id === selectedId) ?? null;

  const handleSelect = (id: DeskArtifact['id']) => {
    setSelectedId(id);
    setPageIdx(0);
  };

  const closeInspector = useCallback(() => setSelectedId(null), []);
  useDialogFocusTrap(Boolean(selected), hudRef, closeInspector);

  return (
    <section
      id="deck"
      className="relative border-t border-white/[0.07] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        {/* Direct Editorial Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <h2 className="font-editorial text-[clamp(30px,4.6vw,50px)] font-extrabold leading-[1.06] text-ivory">
            {t.deck.title}
          </h2>
          <p className="max-w-md text-[15.5px] leading-[1.65] text-stone">
            {t.deck.body}
          </p>
        </div>

        {/* Singular 3D Studio Desk Showcase — direct, immediate, drag-to-orbit */}
        <div
          ref={canvasWrapRef}
          className="anodized-surface relative mt-8 h-[360px] w-full overflow-hidden rounded-[26px] sm:h-[460px] lg:h-[520px]"
        >
          {canWebGL ? (
            <WebGLErrorBoundary
              fallback={<DeckFallbackVisual selectedId={selectedId} onSelect={handleSelect} />}
            >
              <Suspense
                fallback={
                  <div className="flex h-full items-center justify-center text-[13px] text-stone">
                    Loading 3D studio desk…
                  </div>
                }
              >
                <CommandDeckScene3D
                  selectedId={selectedId}
                  onSelect={handleSelect}
                  active={inView}
                  reducedMotion={reducedMotion}
                />
              </Suspense>
            </WebGLErrorBoundary>
          ) : (
            <DeckFallbackVisual selectedId={selectedId} onSelect={handleSelect} />
          )}

          {/* Reset camera button when zoomed into an artifact */}
          {selected && (
            <button
              type="button"
              onClick={closeInspector}
              className="liquid-glass-subtle btn-press absolute left-4 top-4 z-20 inline-flex min-h-[40px] items-center rounded-xl px-3.5 text-[12px] font-semibold text-ivory hover:text-gold-bright"
            >
              {t.deck.resetCamera}
            </button>
          )}

          {/* Subtle bottom orbit hint */}
          {!selected && (
            <div className="liquid-glass-subtle pointer-events-none absolute bottom-4 left-1/2 hidden -translate-x-1/2 rounded-xl px-4 py-1.5 text-[11.5px] font-medium tracking-[0.06em] text-ivory/90 sm:block">
              {t.deck.hint}
            </div>
          )}

          {/* Optical Liquid-Glass Inspector HUD */}
          <AnimatePresence initial={false}>
            {selected && (
              <motion.div
                ref={hudRef}
                key={selected.id}
                role="dialog"
                aria-label={selected.name}
                initial={{ opacity: 0, y: 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.97 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="liquid-glass absolute inset-x-3 bottom-3 z-20 rounded-2xl p-4 sm:inset-x-auto sm:bottom-4 sm:right-4 sm:w-[416px] sm:p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                      {selected.objectLabel[lang]} · <span className="tabular-nums">{selected.price}</span>
                    </p>
                    <h3 className="font-editorial mt-1 text-[24px] font-bold leading-tight text-ivory">
                      {selected.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={closeInspector}
                    aria-label={t.deck.close}
                    className="btn-press inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/14 bg-white/[0.05] text-stone hover:text-ivory"
                  >
                    <CloseGlyph size={15} />
                  </button>
                </div>

                <div className="mt-3 overflow-hidden rounded-xl border border-white/10 bg-obsidian">
                  <img
                    src={selected.pages[pageIdx]}
                    alt={`${selected.name} preview ${pageIdx + 1}`}
                    width={640}
                    height={360}
                    className="media-frame aspect-[16/9] w-full object-cover"
                  />
                </div>

                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2">
                    {selected.pages.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setPageIdx(idx)}
                        aria-label={`${t.deck.page} ${idx + 1}`}
                        aria-current={idx === pageIdx ? 'true' : undefined}
                        className={`btn-press h-10 min-w-[40px] rounded-xl border px-3 text-[12.5px] font-semibold tabular-nums transition-colors ${
                          idx === pageIdx
                            ? 'border-gold bg-gold text-[#140F05]'
                            : 'border-white/15 bg-white/[0.04] text-stone hover:text-ivory'
                        }`}
                      >
                        0{idx + 1}
                      </button>
                    ))}
                  </div>

                  <a
                    href={selected.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-ivory px-4 text-[13.5px] font-semibold text-obsidian hover:bg-gold-bright"
                  >
                    <span>{t.deck.cta}</span>
                    <ExternalGlyph size={13} />
                  </a>
                </div>

                <p className="mt-3 text-[11px] leading-relaxed text-stone-dim">
                  {t.deck.note}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Accessible 4-Object Selector Bar */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {DESK_ARTIFACTS.map((item) => {
            const isSelected = selectedId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-pressed={isSelected}
                className={`btn-press flex min-h-[58px] flex-col items-start justify-center rounded-2xl border px-4 py-2.5 text-left transition-colors duration-200 ${
                  isSelected
                    ? 'border-gold/65 bg-gold/12 text-ivory'
                    : 'border-white/10 bg-carbon/85 text-stone hover:border-white/24 hover:text-ivory'
                }`}
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-gold">
                  {item.objectLabel[lang]}
                </span>
                <span className="mt-0.5 text-[13.5px] font-semibold text-ivory">
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
