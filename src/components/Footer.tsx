import { useLanguage } from '../context/LanguageContext';
import { useViewMode } from '../context/ViewModeContext';
import {
  STORE_URL,
  STUDIO_EMAIL,
  STUDIO_THREADS_HANDLE,
  STUDIO_THREADS_URL,
} from '../data/content';

export function Footer() {
  const { t } = useLanguage();
  const { setMode } = useViewMode();
  const year = new Date().getFullYear();

  return (
    <>
      {/* Direct Closing Studio CTA */}
      <section className="border-t border-white/[0.07] py-16 text-center sm:py-24">
        <div className="mx-auto max-w-[760px] px-4 sm:px-6">
          <h2 className="font-editorial text-[clamp(30px,5.2vw,52px)] font-extrabold leading-[1.06] text-ivory">
            {t.closing.title}
          </h2>
          <p className="mx-auto mt-4 max-w-[50ch] text-[16px] leading-[1.68] text-stone">
            {t.closing.body}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex min-h-[48px] items-center justify-center rounded-xl bg-gold px-7 text-[15px] font-semibold text-[#140F05] hover:bg-gold-bright"
            >
              {t.closing.primary}
            </a>
            <a
              href={`mailto:${STUDIO_EMAIL}`}
              className="btn-press inline-flex min-h-[48px] items-center justify-center rounded-xl border border-white/16 bg-white/[0.03] px-7 text-[15px] font-semibold text-ivory hover:border-white/32 hover:bg-white/[0.06]"
            >
              {t.closing.secondary}
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[0.08] bg-[#05070C]">
        <div className="mx-auto max-w-[1160px] px-4 py-14 sm:px-6 sm:py-16">
          <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
            <div className="max-w-sm">
              <a
                href="#hero"
                className="inline-flex items-center gap-2.5"
                aria-label="Yersolid Studio"
              >
                <img
                  src="/assets/logo.jpg"
                  alt="Yersolid Studio"
                  width={36}
                  height={36}
                  loading="lazy"
                  className="media-frame h-9 w-9 rounded-full object-cover"
                />
                <span
                  translate="no"
                  className="font-editorial text-[21px] font-bold leading-none text-ivory"
                >
                  Yersolid Studio
                </span>
              </a>
              <p className="mt-4 text-[14px] leading-[1.68] text-stone-dim">
                {t.footer.desc}
              </p>
            </div>

            {/* Verified Real Destinations Only (R-24) */}
            <nav className="flex flex-wrap gap-12 sm:gap-16" aria-label="Footer navigation">
              <div>
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-stone-dim">
                  {t.footer.productsHeading}
                </p>
                <ul className="mt-4 space-y-2.5">
                  <li>
                    <a
                      href="#products"
                      className="inline-flex min-h-[36px] items-center text-[14px] text-stone transition-colors hover:text-ivory"
                    >
                      {t.footer.allCollections}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`${STORE_URL}/l/all-access-mega-vault`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center text-[14px] text-stone transition-colors hover:text-ivory"
                    >
                      All-Access Vault
                    </a>
                  </li>
                  <li>
                    <a
                      href={`${STORE_URL}/l/canva-journals-vault`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center text-[14px] text-stone transition-colors hover:text-ivory"
                    >
                      Canva Journals Vault
                    </a>
                  </li>
                  <li>
                    <a
                      href={`${STORE_URL}/l/notion-life-os`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center text-[14px] text-stone transition-colors hover:text-ivory"
                    >
                      Notion Life OS
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-stone-dim">
                  {t.footer.studioHeading}
                </p>
                <ul className="mt-4 space-y-2.5">
                  <li>
                    <a
                      href="#deck"
                      className="inline-flex min-h-[36px] items-center text-[14px] text-stone transition-colors hover:text-ivory"
                    >
                      {t.nav.deck}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#xray"
                      className="inline-flex min-h-[36px] items-center text-[14px] text-stone transition-colors hover:text-ivory"
                    >
                      {t.nav.xray}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#license"
                      className="inline-flex min-h-[36px] items-center text-[14px] text-stone transition-colors hover:text-ivory"
                    >
                      {t.nav.license}
                    </a>
                  </li>
                  <li>
                    <a
                      href="#faq"
                      className="inline-flex min-h-[36px] items-center text-[14px] text-stone transition-colors hover:text-ivory"
                    >
                      {t.nav.faq}
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setMode('studio')}
                      className="inline-flex min-h-[36px] items-center text-[14px] text-gold transition-colors hover:text-gold-bright"
                    >
                      3D {t.nav.viewStudio}
                    </button>
                  </li>
                  <li>
                    <a
                      href={STUDIO_THREADS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center text-[14px] text-stone transition-colors hover:text-ivory"
                    >
                      Threads @{STUDIO_THREADS_HANDLE}
                    </a>
                  </li>
                </ul>
              </div>
            </nav>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] pt-7 text-[13px] text-stone-dim sm:flex-row">
            <p className="tabular-nums">
              © {year} {t.footer.rights}
            </p>
            <p>
              {t.footer.checkoutBy}{' '}
              <a
                href={STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-stone transition-colors hover:text-ivory"
              >
                Gumroad
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
