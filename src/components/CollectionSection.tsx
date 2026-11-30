import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import {
  PRODUCTS,
  type ProductCategory,
  type ProductItem,
} from '../data/content';
import { useDialogFocusTrap } from '../hooks/useScrollProgress';
import { CheckGlyph, CloseGlyph, ExternalGlyph, InspectLensGlyph } from './Icons';

function trackSpecular(e: React.PointerEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

export function CollectionSection() {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<ProductCategory>('all');
  const [inspecting, setInspecting] = useState<ProductItem | null>(null);
  const [galleryIdx, setGalleryIdx] = useState(0);
  const modalRef = useRef<HTMLDivElement>(null);

  const filtered = PRODUCTS.filter((item) => {
    if (filter === 'all') return true;
    if (filter === 'bundle') return item.kind === 'bundle';
    if (filter === 'free') return Boolean(item.free);
    return item.pillar === filter;
  });

  const flagship = filtered.find((p) => p.featured);
  const regularItems = filtered.filter((p) => !p.featured);

  const openPreview = (item: ProductItem) => {
    setInspecting(item);
    setGalleryIdx(0);
  };

  const closePreview = useCallback(() => setInspecting(null), []);
  useDialogFocusTrap(Boolean(inspecting), modalRef, closePreview);

  useEffect(() => {
    if (!inspecting || inspecting.gallery.length <= 1) return;
    const onArrow = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setGalleryIdx((prev) => (prev + 1) % inspecting.gallery.length);
      } else if (e.key === 'ArrowLeft') {
        setGalleryIdx((prev) => (prev - 1 + inspecting.gallery.length) % inspecting.gallery.length);
      }
    };
    window.addEventListener('keydown', onArrow);
    return () => window.removeEventListener('keydown', onArrow);
  }, [inspecting]);

  useEffect(() => {
    document.body.style.overflow = inspecting ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [inspecting]);

  return (
    <section
      id="products"
      className="relative py-8 sm:py-12 lg:py-14"
      aria-label={t.collection.tag}
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        {/* Compact Filter Bar */}
        <div
          className="flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label={t.collection.tag}
        >
          {t.collection.filters.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.key)}
                className={`btn-press relative isolate min-h-[42px] rounded-xl px-4 text-[13.5px] font-semibold transition-colors duration-200 ${
                  active
                    ? 'text-[#140F05]'
                    : 'border border-white/12 bg-white/[0.025] text-stone hover:border-white/26 hover:text-ivory'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="catalog-filter-pill"
                    transition={{ type: 'spring', duration: 0.36, bounce: 0.1 }}
                    className="absolute inset-0 z-0 rounded-xl bg-gold"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Honest Empty State for Coming Soon Shelves (R-27) */}
        {filtered.length === 0 && (
          <div className="anodized-surface mt-8 rounded-3xl px-6 py-14 text-center sm:px-10">
            <h2 className="font-editorial text-[28px] leading-tight text-ivory sm:text-[34px]">
              {t.collection.emptyTitle}
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-[15px] leading-relaxed text-stone">
              {t.collection.emptyBody}
            </p>
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="btn-press mt-7 inline-flex min-h-[46px] items-center rounded-xl bg-gold px-6 text-[14.5px] font-semibold text-[#140F05] hover:bg-gold-bright"
            >
              {t.collection.emptyAction}
            </button>
          </div>
        )}

        {/* Flagship All-Access Vault Horizontal Card — Brushed Gold Rim + Automotive Champagne Sheen */}
        {flagship && (
          <article
            onPointerMove={trackSpecular}
            className="anodized-surface-gold specular-card relative mt-8 grid overflow-hidden rounded-[26px] p-3 sm:p-4 lg:grid-cols-[1.06fr_1fr] lg:gap-7"
          >
            <span className="vault-gold-rim" aria-hidden="true" />
            <span className="vault-sheen" aria-hidden="true" />

            <div className="hover-zoom-img relative z-10 overflow-hidden rounded-[18px] bg-obsidian">
              <img
                src={flagship.cover}
                alt={flagship.name}
                width={900}
                height={540}
                fetchPriority="high"
                className="media-frame aspect-[16/10] h-full w-full object-cover transition-transform duration-500 ease-[var(--ease-apple)]"
              />
              <button
                type="button"
                onClick={() => openPreview(flagship)}
                className="liquid-glass-subtle btn-press absolute bottom-3.5 left-3.5 inline-flex min-h-[40px] items-center gap-2 rounded-xl px-3.5 text-[12.5px] font-semibold text-ivory hover:text-gold-bright"
              >
                <InspectLensGlyph size={14} />
                <span>{t.collection.previewBtn}</span>
              </button>
            </div>

            <div className="relative z-10 flex flex-col justify-between p-3 pt-5 sm:p-4 lg:py-4 lg:pr-5">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-editorial text-[32px] font-extrabold leading-[1.06] text-ivory sm:text-[38px]">
                    {flagship.name}
                  </h2>
                  <div className="inline-flex items-baseline gap-2.5 rounded-xl bg-gold px-3.5 py-1.5 text-[#140F05] tabular-nums">
                    {flagship.comparePrice && (
                      <s className="text-[13.5px] font-medium opacity-65">
                        {flagship.comparePrice}
                      </s>
                    )}
                    <span className="font-editorial text-[22px] font-extrabold leading-none">
                      {flagship.price}
                    </span>
                  </div>
                </div>

                <p className="mt-2 text-[13px] font-medium text-gold-bright">
                  {flagship.tagline[lang]} · {t.collection.saveBadge}
                </p>

                <p className="mt-3.5 text-[15px] leading-[1.68] text-stone">
                  {flagship.desc[lang]}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {flagship.features[lang].map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-[13.5px] leading-snug text-ivory/90"
                    >
                      <CheckGlyph size={15} className="mt-0.5 shrink-0 text-mint" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-col gap-2.5 border-t border-white/10 pt-5 sm:flex-row">
                <a
                  href={flagship.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-gold px-5 text-[15px] font-semibold text-[#140F05] hover:bg-gold-bright"
                >
                  <span>
                    {t.collection.getAccess} · <span className="tabular-nums">{flagship.price}</span>
                  </span>
                  <ExternalGlyph size={14} />
                </a>
                <button
                  type="button"
                  onClick={() => openPreview(flagship)}
                  className="btn-press inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/16 bg-white/[0.03] px-5 text-[14px] font-semibold text-ivory hover:border-white/30"
                >
                  <InspectLensGlyph size={14} />
                  <span>{t.collection.previewBtn}</span>
                </button>
              </div>
            </div>
          </article>
        )}

        {/* Individual Suites Grid — 1 -> 2 -> 3 columns, static host + moving inner .card-surface */}
        {regularItems.length > 0 && (
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {regularItems.map((item) => (
              <article key={item.slug} className="card-hover-host h-full">
                <div
                  onPointerMove={trackSpecular}
                  className="card-surface anodized-surface specular-card flex h-full flex-col rounded-[24px] p-3 transition-[transform,box-shadow] duration-250 ease-[var(--ease-apple)]"
                >
                  <div className="hover-zoom-img relative overflow-hidden rounded-[16px] bg-obsidian">
                    <img
                      src={item.cover}
                      alt={item.name}
                      width={600}
                      height={400}
                      loading="lazy"
                      className="media-frame aspect-[3/2] w-full object-cover transition-transform duration-500 ease-[var(--ease-apple)]"
                    />

                    {item.statusLabel && (
                      <span
                        className={`absolute left-3 top-3 rounded-lg px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] ${
                          item.free
                            ? 'bg-mint text-[#04210F]'
                            : 'border border-gold/45 bg-obsidian/92 text-gold-bright'
                        }`}
                      >
                        {item.statusLabel[lang]}
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => openPreview(item)}
                      aria-label={`${t.collection.previewBtn}: ${item.name}`}
                      className="liquid-glass-subtle btn-press absolute bottom-3 right-3 inline-flex min-h-[38px] items-center gap-1.5 rounded-xl px-3 text-[12px] font-semibold text-ivory hover:text-gold-bright"
                    >
                      <InspectLensGlyph size={13} />
                      <span>{t.collection.previewBtn}</span>
                    </button>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col px-2.5 pb-2 pt-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-editorial text-[22px] font-bold leading-[1.15] text-ivory">
                        {item.name}
                      </h3>
                      <span
                        className={`shrink-0 rounded-lg px-2.5 py-1 font-mono text-[13px] font-semibold tabular-nums ${
                          item.free
                            ? 'bg-mint/15 text-mint'
                            : 'bg-gold/14 text-gold-bright'
                        }`}
                      >
                        {item.free ? (lang === 'id' ? 'Gratis' : 'Free') : item.price}
                      </span>
                    </div>

                    <p className="mt-1 text-[12.5px] font-medium text-stone-dim">
                      {item.tagline[lang]}
                    </p>

                    <p className="mt-3 flex-1 text-[14px] leading-[1.64] text-stone">
                      {item.desc[lang]}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-white/[0.07] pt-4">
                      {item.features[lang].slice(0, 3).map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-[13px] leading-snug text-stone"
                        >
                          <CheckGlyph size={14} className="mt-0.5 shrink-0 text-mint" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Action Footer */}
                    <div className="mt-5 pt-2">
                      {item.coming ? (
                        <button
                          type="button"
                          disabled
                          aria-disabled="true"
                          className="flex min-h-[44px] w-full items-center justify-center rounded-xl border border-dashed border-white/18 text-[13.5px] font-semibold text-stone-dim"
                        >
                          {t.collection.comingSoon}
                        </button>
                      ) : item.variants ? (
                        <div className="grid grid-cols-2 gap-2">
                          {item.variants.map((variant) => {
                            const isCommercial = variant.labelEn === 'Commercial';
                            return (
                              <a
                                key={variant.id}
                                href={`${item.href}?variant=${variant.id}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`btn-press flex min-h-[44px] items-center justify-center rounded-xl px-3 text-[13px] font-semibold tabular-nums ${
                                  isCommercial
                                    ? 'bg-gold text-[#140F05] hover:bg-gold-bright'
                                    : 'border border-white/16 bg-white/[0.03] text-ivory hover:border-white/32'
                                }`}
                              >
                                {lang === 'id' ? variant.labelId : variant.labelEn} · {variant.price}
                              </a>
                            );
                          })}
                        </div>
                      ) : (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-press inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-mint px-4 text-[14px] font-semibold text-[#04210F] hover:brightness-105"
                        >
                          <span>{t.collection.getFree}</span>
                          <ExternalGlyph size={13} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <p className="mt-8 text-center text-[13px] text-stone-dim">
          {t.collection.footerNote}
        </p>
      </div>

      {/* Centered Optical Liquid-Glass Quick-Inspect Modal */}
      <AnimatePresence initial={false}>
        {inspecting && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={inspecting.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closePreview}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-obsidian/80 p-4 backdrop-blur-md"
          >
            <motion.div
              ref={modalRef}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 6 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="liquid-glass max-h-[90dvh] w-full max-w-[880px] overflow-y-auto overscroll-contain rounded-3xl p-4 sm:p-6"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                <div>
                  <h3 className="font-editorial text-[28px] font-bold leading-tight text-ivory sm:text-[34px]">
                    {inspecting.name}
                  </h3>
                  <p className="mt-1 text-[12.5px] font-medium text-gold">
                    {inspecting.tagline[lang]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closePreview}
                  aria-label={t.collection.modalClose}
                  className="btn-press inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/14 bg-white/[0.05] text-stone hover:text-ivory"
                >
                  <CloseGlyph size={16} />
                </button>
              </div>

              <div className="mt-5 grid gap-6 lg:grid-cols-[1.2fr_0.95fr]">
                <div>
                  <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-obsidian">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.img
                        key={inspecting.gallery[galleryIdx] ?? inspecting.cover}
                        src={inspecting.gallery[galleryIdx] ?? inspecting.cover}
                        alt={`${inspecting.name} ${t.collection.modalPageLabel} ${galleryIdx + 1}`}
                        width={800}
                        height={500}
                        initial={{ opacity: 0.35, scale: 1.015 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0.35 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="media-frame aspect-[16/10] w-full object-cover"
                      />
                    </AnimatePresence>
                  </div>

                  {inspecting.gallery.length > 1 && (
                    <div className="mt-3 grid grid-cols-5 gap-2">
                      {inspecting.gallery.map((src, idx) => (
                        <button
                          key={src}
                          type="button"
                          onClick={() => setGalleryIdx(idx)}
                          aria-label={`${t.collection.modalPageLabel} ${idx + 1}`}
                          aria-current={idx === galleryIdx ? 'true' : undefined}
                          className={`btn-press overflow-hidden rounded-xl border p-0.5 transition-colors ${
                            idx === galleryIdx
                              ? 'border-gold bg-gold/15'
                              : 'border-white/12 opacity-65 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={src}
                            alt=""
                            width={160}
                            height={100}
                            className="aspect-[16/10] w-full rounded-[9px] object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex flex-col justify-between">
                  <div>
                    <p className="text-[14.5px] leading-[1.68] text-stone">
                      {inspecting.desc[lang]}
                    </p>

                    <p className="mt-5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-gold">
                      {t.collection.modalWhatsInside}
                    </p>

                    <ul className="mt-3 space-y-2.5">
                      {inspecting.features[lang].map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-[13.5px] leading-snug text-ivory/90"
                        >
                          <CheckGlyph size={14} className="mt-0.5 shrink-0 text-mint" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-5">
                    <p className="mb-3 text-[12px] text-stone-dim">
                      {t.collection.modalChooseLicense}
                    </p>

                    {inspecting.coming ? (
                      <button
                        type="button"
                        disabled
                        aria-disabled="true"
                        className="flex min-h-[46px] w-full items-center justify-center rounded-xl border border-dashed border-white/18 text-[14px] font-semibold text-stone-dim"
                      >
                        {t.collection.comingSoon}
                      </button>
                    ) : inspecting.variants ? (
                      <div className="grid grid-cols-2 gap-2.5">
                        {inspecting.variants.map((variant) => {
                          const isCommercial = variant.labelEn === 'Commercial';
                          return (
                            <a
                              key={variant.id}
                              href={`${inspecting.href}?variant=${variant.id}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`btn-press flex min-h-[46px] items-center justify-center rounded-xl px-3 text-[13.5px] font-semibold tabular-nums ${
                                isCommercial
                                  ? 'bg-gold text-[#140F05] hover:bg-gold-bright'
                                  : 'border border-white/18 bg-white/[0.04] text-ivory hover:border-white/35'
                              }`}
                            >
                              {lang === 'id' ? variant.labelId : variant.labelEn} · {variant.price}
                            </a>
                          );
                        })}
                      </div>
                    ) : (
                      <a
                        href={inspecting.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-press inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-gold px-5 text-[14.5px] font-semibold text-[#140F05] hover:bg-gold-bright"
                      >
                        <span>
                          {inspecting.free
                            ? t.collection.getFree
                            : `${t.collection.getAccess} · ${inspecting.price}`}
                        </span>
                        <ExternalGlyph size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
