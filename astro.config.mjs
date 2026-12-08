import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://kuoo.uk',
  integrations: [sitemap({
    exclude: ['/zh/blog/tag/**', '/en/blog/tag/**'],
  })],
  markdown: {
    shikiConfig: { theme: 'github-dark' },
  },
});
