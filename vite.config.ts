import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 720,
    rollupOptions: {
      output: {
        manualChunks: {
          'three-core': ['three'],
          'r3f-core': ['@react-three/fiber', '@react-three/drei', 'maath'],
          postfx: ['@react-three/postprocessing', 'postprocessing'],
          motion: ['motion', 'lenis'],
        },
      },
    },
  },
});
