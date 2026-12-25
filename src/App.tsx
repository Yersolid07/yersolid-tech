import { ClassicStorefront } from './components/ClassicStorefront';
import { ProductDialog } from './components/ProductDialog';
import { StudioRoom } from './components/StudioRoom';
import { useLanguage } from './context/LanguageContext';
import { useViewMode } from './context/ViewModeContext';

export default function App() {
  const { mode } = useViewMode();
  const { t } = useLanguage();

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.nav.skipToContent}
      </a>
      {/* The room itself is light; only its 3D scene loads separately. */}
      {mode === 'studio' ? <StudioRoom /> : <ClassicStorefront />}
      <ProductDialog />
    </>
  );
}
