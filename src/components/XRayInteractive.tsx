import { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { XRAY_SAMPLES } from '../data/content';
import { InspectLensGlyph } from './Icons';

export type XRayTab = 'prompts' | 'sheets' | 'notion';

const TABS: XRayTab[] = ['prompts', 'sheets', 'notion'];

interface XRayInteractiveProps {
  initialTab?: XRayTab;
  compact?: boolean;
  filterId?: string;
  pillLayoutId?: string;
}

export function XRayInteractive({
  initialTab = 'prompts',
  compact = false,
  filterId = 'ys-liquid-refract',
  pillLayoutId = 'xray-tab-pill',
}: XRayInteractiveProps) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<XRayTab>(initialTab);
  const [pointerActive, setPointerActive] = useState(false);
  const [fullReveal, setFullReveal] = useState(false);
  const [coords, setCoords] = useState({ x: 50, y: 50 });
  const surfaceRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(320);
  const rawY = useMotionValue(180);
  const smoothX = useSpring(rawX, { stiffness: 220, damping: 26, mass: 0.6 });
  const smoothY = useSpring(rawY, { stiffness: 220, damping: 26, mass: 0.6 });
  const rawRadius = useMotionValue(0);
  const smoothRadius = useSpring(rawRadius, { stiffness: 220, damping: 25, mass: 0.5 });

  const maskImage = useMotionTemplate`radial-gradient(circle ${smoothRadius}px at ${smoothX}px ${smoothY}px, #000 94%, transparent 100%)`;

  const sample = XRAY_SAMPLES[activeTab];

  const handlePointer = (e: React.PointerEvent<HTMLDivElement>) => {
    if (fullReveal) return;
    const el = surfaceRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    rawX.set(x);
    rawY.set(y);
    rawRadius.set(compact ? 116 : 142);
    setCoords({
      x: Math.round((x / Math.max(1, rect.width)) * 100),
      y: Math.round((y / Math.max(1, rect.height)) * 100),
    });
    if (!pointerActive) setPointerActive(true);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (fullReveal) return;
    if (e.pointerType === 'mouse') {
      rawRadius.set(0);
      setPointerActive(false);
    }
  };

  const toggleFullReveal = () => {
    setFullReveal((prev) => {
      const next = !prev;
      if (!next) {
        setPointerActive(false);
        rawRadius.set(0);
      }
      return next;
    });
  };

  const blueprintContent = (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-24"
        style={{
          backgroundImage:
            'linear-gradient(rgba(214,177,107,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(214,177,107,0.22) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div className="relative z-10 flex items-center justify-between border-b border-gold/25 pb-2.5">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-gold">
          {sample.fileLabel}
        </span>
        <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-mint">
          X-RAY LAYER
        </span>
      </div>
      <pre className="relative z-10 my-auto overflow-x-auto py-2.5 font-mono text-[clamp(10.5px,1.2vw,14px)] leading-[1.95] text-gold-bright">
        {sample.code}
      </pre>
      <div className="relative z-10 flex items-center justify-between border-t border-gold/20 pt-2 font-mono text-[10.5px] text-stone">
        <span>YERSOLID // SOURCE</span>
        <span>EDITABLE FILE</span>
      </div>
    </>
  );

  const controls = (
    <div>
      {!compact && (
        <>
          <h2 className="font-editorial text-[clamp(30px,4.5vw,50px)] font-extrabold leading-[1.06] text-ivory">
            {t.xray.title}
          </h2>
          <p className="mt-4 max-w-[46ch] text-[15.5px] leading-[1.68] text-stone sm:text-[16.5px]">
            {t.xray.body}
          </p>
        </>
      )}

      <div
        className={`flex flex-wrap items-center gap-2 ${compact ? '' : 'mt-7'}`}
        role="tablist"
        aria-label={t.xray.tag}
      >
        {TABS.map((key) => {
          const selected = key === activeTab;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveTab(key)}
              className={`btn-press relative isolate min-h-[42px] rounded-xl px-3.5 text-[13px] font-semibold transition-colors duration-200 ${
                selected
                  ? 'text-[#140F05]'
                  : 'border border-white/14 bg-white/[0.03] text-stone hover:border-white/28 hover:text-ivory'
              }`}
            >
              {selected && (
                <motion.span
                  layoutId={pillLayoutId}
                  transition={{ type: 'spring', duration: 0.36, bounce: 0.1 }}
                  className="absolute inset-0 z-0 rounded-xl bg-gold"
                />
              )}
              <span className="relative z-10">{t.xray.tabs[key]}</span>
            </button>
          );
        })}

        {compact && (
          <button
            type="button"
            onClick={toggleFullReveal}
            aria-pressed={fullReveal}
            className="btn-press ml-auto inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-gold/38 bg-gold/10 px-3.5 text-[12.5px] font-semibold text-gold-bright hover:bg-gold/18"
          >
            <InspectLensGlyph size={14} />
            <span>{fullReveal ? t.xray.toggleOff : t.xray.toggleOn}</span>
          </button>
        )}
      </div>

      {!compact && (
        <>
          <div className="mt-4">
            <button
              type="button"
              onClick={toggleFullReveal}
              aria-pressed={fullReveal}
              className="btn-press inline-flex min-h-[44px] items-center gap-2.5 rounded-xl border border-gold/38 bg-gold/10 px-4 text-[13.5px] font-semibold text-gold-bright hover:bg-gold/18"
            >
              <InspectLensGlyph size={15} />
              <span>{fullReveal ? t.xray.toggleOff : t.xray.toggleOn}</span>
            </button>
          </div>
          <p className="mt-4 text-[12.5px] text-stone-dim">{t.xray.sample}</p>
        </>
      )}
    </div>
  );

  const viewport = (
    <div
      ref={surfaceRef}
      onPointerMove={handlePointer}
      onPointerDown={handlePointer}
      onPointerLeave={handlePointerLeave}
      className={`anodized-surface relative aspect-[16/10] w-full overflow-hidden rounded-[22px] sm:rounded-[26px] [touch-action:pan-y] ${
        !fullReveal && pointerActive ? 'cursor-none' : 'cursor-crosshair'
      }`}
    >
      <img
        src={sample.img}
        alt={t.xray.tabs[activeTab]}
        width={1000}
        height={625}
        loading="lazy"
        className="media-frame absolute inset-0 z-0 h-full w-full object-cover"
      />

      {fullReveal ? (
        <div className="absolute inset-0 z-10 flex flex-col justify-between bg-[#070B13]/97 p-4 sm:p-7">
          {blueprintContent}
        </div>
      ) : (
        <motion.div
          style={{
            maskImage,
            WebkitMaskImage: maskImage,
          }}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between bg-[#070B13]/97 p-4 sm:p-7"
          aria-hidden={!pointerActive}
        >
          {blueprintContent}
        </motion.div>
      )}

      {!fullReveal && (
        <motion.div
          aria-hidden="true"
          style={{
            x: smoothX,
            y: smoothY,
            translateX: '-50%',
            translateY: '-50%',
            backdropFilter: `url(#${filterId}) saturate(165%)`,
            WebkitBackdropFilter: 'saturate(165%)',
          }}
          animate={{
            opacity: pointerActive ? 1 : 0,
            scale: pointerActive ? 1 : 0.84,
          }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className={`pointer-events-none absolute left-0 top-0 z-20 rounded-full border border-gold-bright/85 bg-white/[0.03] shadow-[inset_0_1px_14px_rgba(255,255,255,0.3),inset_0_-2px_10px_rgba(214,177,107,0.22),0_0_0_1px_rgba(7,9,15,0.75),0_20px_52px_rgba(0,0,0,0.6)] ${
            compact ? 'h-[232px] w-[232px]' : 'h-[284px] w-[284px]'
          }`}
        >
          <div className="absolute inset-2 rounded-full border border-white/18" />
          <span className="absolute left-1/2 top-1 h-2.5 w-[1px] -translate-x-1/2 bg-gold-bright/80" />
          <span className="absolute bottom-1 left-1/2 h-2.5 w-[1px] -translate-x-1/2 bg-gold-bright/80" />
          <span className="absolute left-1 top-1/2 h-[1px] w-2.5 -translate-y-1/2 bg-gold-bright/80" />
          <span className="absolute right-1 top-1/2 h-[1px] w-2.5 -translate-y-1/2 bg-gold-bright/80" />
        </motion.div>
      )}

      {pointerActive && !fullReveal && (
        <div className="liquid-glass-subtle pointer-events-none absolute right-3 top-3 z-20 rounded-lg px-2.5 py-1 font-mono text-[10.5px] tabular-nums text-gold-bright">
          X:{String(coords.x).padStart(2, '0')} Y:{String(coords.y).padStart(2, '0')}
        </div>
      )}

      {!pointerActive && !fullReveal && (
        <div className="liquid-glass-subtle pointer-events-none absolute bottom-3 left-1/2 z-20 max-w-[92%] -translate-x-1/2 truncate rounded-xl px-3.5 py-2 text-center text-[11.5px] font-medium tracking-[0.04em] text-ivory">
          {t.xray.hint}
        </div>
      )}
    </div>
  );

  return (
    <>
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <filter id={filterId} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.014 0.014"
              numOctaves="2"
              seed="4"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="10"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {compact ? (
        <div className="space-y-3.5">
          {controls}
          {viewport}
          <p className="text-[12px] text-stone-dim">{t.xray.sample}</p>
        </div>
      ) : (
        <div className="mx-auto grid max-w-[1160px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
          {controls}
          {viewport}
        </div>
      )}
    </>
  );
}
