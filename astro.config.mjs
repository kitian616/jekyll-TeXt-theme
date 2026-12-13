import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';

import { rehypeRouge } from './src/lib/rehype-rouge.mjs';

export default defineConfig({
  site: 'https://miyako.github.io',
  trailingSlash: 'always',
  markdown: {
    syntaxHighlight: false,
    processor: unified({
      rehypePlugins: [rehypeRouge],
    }),
  },
  integrations: [sitemap()],
});
