import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { productPath, slugFromPath } from '../data/catalog';
import { ABOUT, isAboutPath } from '../data/about';
import { findProduct, type ProductItem } from '../data/products';
import { useLanguage } from './LanguageContext';

interface ProductContextValue {
  path: string;
  product: ProductItem | null;
  /** The address points at a product that does not exist. */
  missing: boolean;
  openProduct: (slug: string) => void;
  closeProduct: () => void;
}

const ProductContext = createContext<ProductContextValue>({
  path: '/',
  product: null,
  missing: false,
  openProduct: () => undefined,
  closeProduct: () => undefined,
});

interface ProductHistoryState {
  ysOpened?: boolean;
}

const isUnknownPath = (path: string) => path !== '/' && path !== '/index.html' && !isAboutPath(path);

export function ProductProvider({ children }: { children: ReactNode }) {
  const { lang, t } = useLanguage();
  const [path, setPath] = useState(() => window.location.pathname);

  useEffect(() => {
    const sync = () => setPath(window.location.pathname);
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  const product = findProduct(slugFromPath(path));
  const missing = !product && isUnknownPath(path);

  const openProduct = useCallback((slug: string) => {
    const url = productPath(slug) + window.location.search;
    const alreadyOpen = Boolean(findProduct(slugFromPath(window.location.pathname)));
    if (alreadyOpen) {
      window.history.replaceState(window.history.state, '', url);
    } else {
      window.history.pushState({ ysOpened: true } satisfies ProductHistoryState, '', url);
    }
    setPath(window.location.pathname);
  }, []);

  const closeProduct = useCallback(() => {
    const state = window.history.state as ProductHistoryState | null;
    if (state?.ysOpened) {
      window.history.back();
      return;
    }
    // Opened from a shared link: there is no earlier page of ours to go back to.
    window.history.replaceState(null, '', '/' + window.location.search);
    setPath('/');
  }, []);

  useEffect(() => {
    document.title = product
      ? `${product.name[lang]} | Yersolid Studio`
      : isAboutPath(path)
        ? `${ABOUT[lang].title} | Yersolid Studio`
        : t.pageTitle;
  }, [product, path, lang, t]);

  const value = useMemo(
    () => ({ path, product, missing, openProduct, closeProduct }),
    [path, product, missing, openProduct, closeProduct]
  );
  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
}

export const useProduct = () => useContext(ProductContext);

/** A real link to the product address that opens the detail in place on a plain click. */
export function useProductLink() {
  const { openProduct } = useProduct();
  return useCallback(
    (slug: string) => ({
      href: productPath(slug),
      onClick: (e: MouseEvent<HTMLAnchorElement>) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        openProduct(slug);
      },
    }),
    [openProduct]
  );
}
