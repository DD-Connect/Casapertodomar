// Astro-configuratie: statische site voor www.casapertodomar.com met sitemap in NL/EN/DE.
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const UITSLUITEN = ['/bedankt/', '/en/thank-you/', '/de/danke/'];

export default defineConfig({
  site: 'https://www.casapertodomar.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  image: { responsiveStyles: false },
  integrations: [
    sitemap({
      filter: (page) => !UITSLUITEN.some((p) => page.endsWith(p)),
      i18n: { defaultLocale: 'nl', locales: { nl: 'nl', en: 'en', de: 'de' } },
    }),
  ],
});
