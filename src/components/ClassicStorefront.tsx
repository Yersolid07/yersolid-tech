import { Catalog } from './Catalog';
import { CommandDeck } from './CommandDeck';
import { FaqSection } from './FaqSection';
import { Footer } from './Footer';
import { ClassicHeader } from './Header';
import { Hero } from './Hero';
import { LicenseSection } from './LicenseSection';
import { VaultSection } from './VaultSection';

export function ClassicStorefront() {
  return (
    <div className="min-h-screen">
      <ClassicHeader />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Catalog />
        <VaultSection />
        <CommandDeck />
        <LicenseSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
