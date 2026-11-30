import { defineConfig } from 'vite';

// Modeller (public/models) ve geç yüklenen mekânlar ayrı dosyalardır; dist/ bir web sunucusundan açılmalıdır
// (npm run preview ya da GitHub Pages). base './' sayesinde alt klasörde de çalışır.
export default defineConfig({
  base: './',
  build: { target: 'es2019', chunkSizeWarningLimit: 1500 }
});
