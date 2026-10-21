import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// MeowLauncher 26.X.X renderer build.
// Output goes to ../dist/ui so the asar packer can put it next to dist/main.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: '../dist/ui',
    emptyOutDir: true,
    target: 'chrome126',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 2048,
    rollupOptions: {
      // Renderers: the lobby shell (index.html), the standalone official setup
      // window (installer.html, 888x498 DuiLib skin), the settings window
      // (settings.html, official 720x806), the official common.html family
      // (common.html?type=...), the 380x155 toast (notify.html), the official
      // 1601x910 crash window (crash.html) and the official 1601x910 multi-tab
      // browser window (browser.html).
      input: {
        main: 'index.html',
        installer: 'installer.html',
        settings: 'settings.html',
        common: 'common.html',
        notify: 'notify.html',
        crash: 'crash.html',
        browser: 'browser.html',
      },
      output: {
        manualChunks: {
          react: ['react', 'react-dom/client'],
        },
      },
    },
  },
  server: {
    port: 5273,
    strictPort: true,
  },
});
