import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// Support dynamic base path from environment variable (set during CI/CD)
const basePath = process.env.PUBLIC_BASE_PATH || '/';

export default defineConfig({
  site: 'https://manopause.help',
  base: basePath,
  integrations: [react(), mdx(), sitemap()],
  output: 'static',
  build: {
    format: 'directory'
  },
  trailingSlash: 'always'
});
