import { ProductDialog } from './components/ProductDialog';
import { Storefront } from './components/Storefront';
import { useLanguage } from './context/LanguageContext';

export default function App() {
  const { t } = useLanguage();

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.nav.skipToContent}
      </a>
      <Storefront />
      <ProductDialog />
    </>
  );
}
