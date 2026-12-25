import { useState, type ReactNode } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { LanguageSwitch, ThemeToggle, ViewSwitch } from './Controls';
import { Dialog } from './Dialog';
import { MenuGlyph } from './Icons';

interface HeaderProps {
  onBrandClick: () => void;
  /** Section links, repeated inside the menu on narrow screens. */
  nav: ReactNode;
  menuNav?: (close: () => void) => ReactNode;
  overlay?: boolean;
}

export function Header({ onBrandClick, nav, menuNav, overlay = false }: HeaderProps) {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header ${overlay ? 'site-header-overlay' : ''}`}>
      <div className="mx-auto flex h-16 max-w-[1240px] items-center gap-3 px-3 sm:px-6">
        <button type="button" onClick={onBrandClick} aria-label="Yersolid Studio" className="brand">
          <img src="/assets/logo.jpg" alt="" width={36} height={36} className="h-9 w-9 rounded-full" />
          <span translate="no" className="display hidden text-[19px] sm:block">
            Yersolid Studio
          </span>
        </button>

        <div className="mx-auto hidden lg:block">{nav}</div>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <ViewSwitch />
          <LanguageSwitch className="hidden md:inline-grid" />
          <span className="hidden md:block">
            <ThemeToggle />
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-haspopup="dialog"
            className={`button button-quiet button-small ${menuNav ? 'lg:hidden' : 'md:hidden'}`}
          >
            <MenuGlyph size={17} />
            {t.nav.menu}
          </button>
        </div>
      </div>

      {menuOpen && (
        <Dialog label={t.nav.menu} closeLabel={t.nav.close} onClose={closeMenu} placement="menu">
          <div className="grid gap-4 px-5 pb-5">
            {menuNav?.(closeMenu)}
            <div className="flex flex-wrap items-center gap-3 md:hidden">
              <LanguageSwitch />
              <ThemeToggle withLabel />
            </div>
          </div>
        </Dialog>
      )}
    </header>
  );
}

export function ClassicHeader() {
  const { t } = useLanguage();
  const links = [
    ['#catalog', t.nav.products],
    ['#desk', t.nav.deck],
    ['#licenses', t.nav.license],
    ['#faq', t.nav.faq],
  ];

  return (
    <Header
      onBrandClick={() => window.scrollTo({ top: 0 })}
      nav={
        <nav aria-label={t.nav.mainLabel} className="flex gap-1">
          {links.map(([href, label]) => (
            <a key={href} href={href} className="nav-link">
              {label}
            </a>
          ))}
        </nav>
      }
      menuNav={(close) => (
        <nav aria-label={t.nav.mainLabel} className="grid">
          {links.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="menu-link"
              onClick={(e) => {
                e.preventDefault();
                close();
                // The page is inert until the dialog has closed.
                requestAnimationFrame(() => document.querySelector(href)?.scrollIntoView());
              }}
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    />
  );
}
