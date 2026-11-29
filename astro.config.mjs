// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Your live domain. Used for canonical URLs and the sitemap.
  site: 'https://veniso.co.uk',
  // Demo sites (/work/cafe/ etc.) are noindex, so keep them out of the sitemap.
  integrations: [sitemap({ filter: (page) => !/\/work\/(cafe|trades|salon)\//.test(page) })],
  build: {
    // Inline small CSS straight into the HTML for faster first paint.
    inlineStylesheets: 'auto',
  },
});
