import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://japanese-events-london.netlify.app',
  devToolbar: { enabled: false },
  vite: {
    build: {
      // Keep page scripts as separate files (never inlined), so the
      // Content-Security-Policy in public/_headers can forbid inline scripts.
      assetsInlineLimit: 0,
    },
  },
});
