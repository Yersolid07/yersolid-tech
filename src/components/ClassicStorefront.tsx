import { Header } from './Header';
import { Hero } from './Hero';
import { CollectionSection } from './CollectionSection';
import { StudioProofStrip } from './StudioProofStrip';
import { CommandDeck } from './CommandDeck';
import { XRaySection } from './XRaySection';
import { ValueCompareSection } from './ValueCompareSection';
import { LicenseSection } from './LicenseSection';
import { FaqSection } from './FaqSection';
import { SpatialDock } from './SpatialDock';
import { Footer } from './Footer';

export function ClassicStorefront() {
  return (
    <div className="studio-grain min-h-screen bg-obsidian text-ivory">
      <Header />
      <SpatialDock />

      <main id="main-content">
        <Hero />
        <CollectionSection />
        <StudioProofStrip />
        <CommandDeck />
        <XRaySection />
        <ValueCompareSection />
        <LicenseSection />
        <FaqSection />
      </main>

      <Footer />
    </div>
  );
}
