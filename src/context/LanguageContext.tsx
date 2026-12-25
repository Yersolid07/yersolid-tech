import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { COPY, type CopyDictionary } from '../data/copy';
import type { Lang } from '../data/products';

interface LanguageContextValue {
  lang: Lang;
  setLang: (next: Lang) => void;
  t: CopyDictionary;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => undefined,
  t: COPY.en,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('ys-lang');
      if (saved === 'en' || saved === 'id') return saved;
      if (typeof navigator !== 'undefined' && navigator.language.toLowerCase().startsWith('id')) {
        return 'id';
      }
    } catch {
      // Ignore storage restrictions
    }
    return 'en';
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('ys-lang', lang);
    } catch {
      // Ignore storage restrictions
    }
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: COPY[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
