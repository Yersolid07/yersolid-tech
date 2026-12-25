import type { CSSProperties } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useViewMode } from '../context/ViewModeContext';
import { MoonGlyph, SunGlyph } from './Icons';

interface SegmentedProps<T extends string> {
  label: string;
  value: T;
  options: { value: T; label: string; lang?: string }[];
  onChange: (next: T) => void;
  className?: string;
}

export function Segmented<T extends string>({ label, value, options, onChange, className = '' }: SegmentedProps<T>) {
  const index = Math.max(0, options.findIndex((o) => o.value === value));
  return (
    <div
      role="group"
      aria-label={label}
      className={`segmented ${className}`}
      style={{ '--n': options.length, '--i': index } as CSSProperties}
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          lang={option.lang}
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function ViewSwitch({ className }: { className?: string }) {
  const { t } = useLanguage();
  const { mode, setMode } = useViewMode();
  return (
    <Segmented
      label={t.nav.viewGroupLabel}
      value={mode}
      onChange={setMode}
      className={className}
      options={[
        { value: 'studio', label: t.nav.viewStudio },
        { value: 'classic', label: t.nav.viewClassic },
      ]}
    />
  );
}

export function LanguageSwitch({ className }: { className?: string }) {
  const { lang, setLang, t } = useLanguage();
  return (
    <Segmented
      label={t.nav.languageLabel}
      value={lang}
      onChange={setLang}
      className={className}
      options={[
        { value: 'en', label: 'EN', lang: 'en' },
        { value: 'id', label: 'ID', lang: 'id' },
      ]}
    />
  );
}

export function ThemeToggle({ withLabel = false }: { withLabel?: boolean }) {
  const { t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const label = theme === 'night' ? t.nav.toDay : t.nav.toNight;
  const icon = theme === 'night' ? <SunGlyph size={18} /> : <MoonGlyph size={18} />;
  if (withLabel) {
    return (
      <button type="button" onClick={toggleTheme} className="button button-quiet">
        {icon}
        {label}
      </button>
    );
  }
  return (
    <button type="button" onClick={toggleTheme} aria-label={label} title={label} className="icon-button">
      {icon}
    </button>
  );
}
