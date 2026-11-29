// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static site for Cloudflare (Workers static assets or Pages). Output: ./dist
export default defineConfig({
  site: 'https://startfreshauto.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({ filter: (page) => !page.includes('/404') && !page.includes('/book-draft') && !page.includes('-draft/') }),
  ],
});
