import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { aboutPage, homePage, notFoundPage, productPage, sitemap } from './scripts/seo.ts';
import { ABOUT_PATH } from './src/data/about.ts';
import { productPath } from './src/data/catalog.ts';
import { PRODUCTS } from './src/data/products.ts';

/** Writes a real page per product, so shared links and search results show the right name and cover. */
function productPages(): Plugin {
  let outDir = '';
  return {
    name: 'product-pages',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      const shell = await readFile(resolve(outDir, 'index.html'), 'utf8');
      const aboutDir = resolve(outDir, `.${ABOUT_PATH}`);
      await mkdir(aboutDir, { recursive: true });
      await Promise.all([
        writeFile(resolve(outDir, 'index.html'), homePage(shell)),
        writeFile(resolve(outDir, 'sitemap.xml'), sitemap()),
        writeFile(resolve(outDir, '404.html'), notFoundPage(shell)),
        writeFile(resolve(aboutDir, 'index.html'), aboutPage(shell)),
        ...PRODUCTS.map(async (product) => {
          const dir = resolve(outDir, `.${productPath(product.slug)}`);
          await mkdir(dir, { recursive: true });
          await writeFile(resolve(dir, 'index.html'), productPage(shell, product));
        }),
      ]);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), productPages()],
});
