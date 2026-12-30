import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The one place that holds the site's address. .github/workflows/deploy.yml forwards the old one here.
const address = 'https://anton-klapp.pages.dev';

export default defineConfig({
  site: process.env.CF_PAGES ? address : 'http://localhost:4321',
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
