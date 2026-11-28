// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Your live domain. Used for canonical URLs and the sitemap.
  site: 'https://veniso.co.uk',
  integrations: [sitemap()],
  build: {
    // Inline small CSS straight into the HTML for faster first paint.
    inlineStylesheets: 'auto',
  },
});
