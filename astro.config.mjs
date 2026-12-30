import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // GitHub fills in the address when it publishes, so changing domain needs no change here.
  site: process.env.SITE_URL || 'http://localhost:4321',
  integrations: [sitemap()],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  devToolbar: { enabled: false },
  fonts: [{
    provider: fontProviders.local(),
    name: 'Hanken Grotesk',
    cssVariable: '--font-sans',
    fallbacks: ['Helvetica Neue', 'Arial', 'sans-serif'],
    options: { variants: [{ weight: '100 900', style: 'normal', src: ['./src/assets/fonts/hanken-grotesk.woff2'] }] },
  }],
});
