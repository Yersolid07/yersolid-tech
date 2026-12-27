import { useEffect } from 'react';
import { useProduct } from '../context/ProductContext';
import { isAboutPath } from '../data/about';
import { About } from './About';
import { Catalog } from './Catalog';
import { FaqSection } from './FaqSection';
import { Footer } from './Footer';
import { Header } from './Header';
import { Hero } from './Hero';

export function Storefront() {
  const { path } = useProduct();

  // The sections are drawn after the browser has looked for the #section in the address.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <main id="main-content" tabIndex={-1}>
        {isAboutPath(path) ? (
          <About />
        ) : (
          <>
            <Hero />
            <Catalog />
            <FaqSection />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
