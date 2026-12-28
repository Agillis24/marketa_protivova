import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  // Web běží na vlastní doméně v kořeni, proto absolutní base.
  base: '/',
  define: {
    // Rok sestavení: první vykreslení v prohlížeči musí odpovídat předrenderovanému HTML.
    __BUILD_YEAR__: new Date().getFullYear(),
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    rollupOptions: {
      // Každá stránka webu má vlastní HTML soubor.
      input: ['index.html', 'pravni-informace/index.html', 'ochrana-osobnich-udaju/index.html'],
    },
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
  },
})
