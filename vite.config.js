import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// dist/index.html tek başına (file:// ile bile) açılabilsin diye bütün JS ve CSS sayfanın içine gömülür.
export default defineConfig({
  base: './',
  plugins: [viteSingleFile()],
  build: { target: 'es2019', chunkSizeWarningLimit: 2000 }
});
