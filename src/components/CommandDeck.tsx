import { lazy, Suspense, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useProduct, useProductLink } from '../context/ProductContext';
import { useViewMode } from '../context/ViewModeContext';
import { useTheme } from '../context/ThemeContext';
import { DESK_ARTIFACTS, type DeskArtifact } from '../data/copy';
import { findProduct } from '../data/products';
import { useMediaQuery, usePrefersReducedMotion, useSeen } from '../hooks/useMedia';
import { isWebGLAvailable, WebGLErrorBoundary } from './WebGLErrorBoundary';

const CommandDeckScene3D = lazy(() =>
  import('./CommandDeckScene3D').then((m) => ({ default: m.CommandDeckScene3D }))
);

/**
 * The still picture is always there first. A mouse user gets the live desk on arrival;
 * on touch screens it only loads after a tap, because it costs data and battery.
 */
export function CommandDeck() {
  const { lang, t } = useLanguage();
  const { openProduct } = useProduct();
  const link = useProductLink();
  const { setMode } = useViewMode();
  const { theme } = useTheme();
  const reducedMotion = usePrefersReducedMotion();
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const stageRef = useRef<HTMLDivElement>(null);
  const seen = useSeen(stageRef);
  const [requested, setRequested] = useState(false);
  const live = (requested || (seen && finePointer)) && isWebGLAvailable();

  const select = (id: DeskArtifact['id']) => {
    const artifact = DESK_ARTIFACTS.find((a) => a.id === id);
    if (artifact) openProduct(artifact.productSlug);
  };

  return (
    <section id="desk" className="section">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div>
          <h2 className="section-title">{t.deck.title}</h2>
          <p className="section-lead">{t.deck.body}</p>
        </div>
        <button type="button" onClick={() => setMode('studio')} className="button button-quiet">
          {t.deck.enterStudio}
        </button>
      </div>

      <div ref={stageRef} className="desk-stage">
        <img src={`/assets/img/desk-${theme}.webp`} alt="" loading="lazy" decoding="async" className="desk-poster" />
        {live ? (
          <WebGLErrorBoundary fallback={null}>
            <Suspense fallback={<p role="status" className="desk-status">{t.deck.loading}</p>}>
              <div className="desk-live" role="img" aria-label={t.deck.hint}>
                <CommandDeckScene3D onSelect={select} reducedMotion={reducedMotion} />
              </div>
            </Suspense>
          </WebGLErrorBoundary>
        ) : (
          !finePointer &&
          isWebGLAvailable() && (
            <button type="button" onClick={() => setRequested(true)} className="button button-primary desk-start">
              {t.deck.start}
            </button>
          )
        )}
      </div>

      <ul className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-4">
        {DESK_ARTIFACTS.map((artifact) => (
          <li key={artifact.id}>
            <a {...link(artifact.productSlug)} className="desk-item">
              <span className="font-semibold text-ivory">{artifact.objectLabel[lang]}</span>
              <span className="text-stone">{findProduct(artifact.productSlug)?.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
