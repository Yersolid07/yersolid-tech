import { Catalog } from './Catalog';
import { FaqSection } from './FaqSection';
import { Footer } from './Footer';
import { Header } from './Header';
import { Hero } from './Hero';

export function Storefront() {
  return (
    <div className="min-h-screen">
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Catalog />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
