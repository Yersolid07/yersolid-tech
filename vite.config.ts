import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { homePage, productPage, sitemap } from './scripts/seo.ts';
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
      await Promise.all([
        writeFile(resolve(outDir, 'index.html'), homePage(shell)),
        writeFile(resolve(outDir, 'sitemap.xml'), sitemap()),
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
  build: {
    chunkSizeWarningLimit: 720,
    rollupOptions: {
      output: {
        // React stays out of the 3D chunks, otherwise the catalog has to download three.js too.
        manualChunks(id) {
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react';
          if (/node_modules\/three\//.test(id)) return 'three';
          return undefined;
        },
      },
    },
  },
});
