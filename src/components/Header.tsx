import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useProduct } from '../context/ProductContext';
import { isAboutPath } from '../data/about';
import { LanguageSwitch, ThemeToggle } from './Controls';
import { Dialog } from './Dialog';
import { MenuGlyph } from './Icons';

export function Header() {
  const { t } = useLanguage();
  const { path } = useProduct();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const onHome = !isAboutPath(path);
  const home = onHome ? '' : '/';
  const links = [
    [`${home}#catalog`, t.nav.products],
    [`${home}#faq`, t.nav.faq],
  ];

  return (
    <header className="site-header">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center gap-3 px-3 sm:px-6">
        <a
          href="/"
          onClick={(e) => {
            if (!onHome || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            window.scrollTo({ top: 0 });
          }}
          aria-label="Yersolid Studio"
          className="brand"
        >
          <img src="/assets/logo.jpg" alt="" width={36} height={36} className="h-9 w-9 rounded-full" />
          <span translate="no" className="display text-[19px]">
            Yersolid Studio
          </span>
        </a>

        <nav aria-label={t.nav.mainLabel} className="ml-auto hidden gap-1 md:flex">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="nav-link">
              {label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <LanguageSwitch className="hidden md:inline-grid" />
          <span className="hidden md:block">
            <ThemeToggle />
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-haspopup="dialog"
            className="button button-quiet button-small md:hidden"
          >
            <MenuGlyph size={17} />
            {t.nav.menu}
          </button>
        </div>
      </div>

      {menuOpen && (
        <Dialog label={t.nav.menu} closeLabel={t.nav.close} onClose={closeMenu} placement="menu">
          <div className="grid gap-4 px-5 pb-5">
            <nav aria-label={t.nav.mainLabel} className="grid">
              {links.map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  className="menu-link"
                  onClick={(e) => {
                    closeMenu();
                    if (!onHome) return;
                    e.preventDefault();
                    // The page is inert until the dialog has closed.
                    requestAnimationFrame(() => document.querySelector(href)?.scrollIntoView());
                  }}
                >
                  {label}
                </a>
              ))}
            </nav>
            <div className="flex flex-wrap items-center gap-3">
              <LanguageSwitch />
              <ThemeToggle withLabel />
            </div>
          </div>
        </Dialog>
      )}
    </header>
  );
}
