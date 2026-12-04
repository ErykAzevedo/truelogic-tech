// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://truelogic.tech',
  output: 'static',
  integrations: [sitemap()],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'pt'],
    routing: {
      // Serve English at `/` (no /en redirect flash). ES/PT stay prefixed.
      prefixDefaultLocale: false,
    },
  },
  build: {
    format: 'directory',
  },
});
