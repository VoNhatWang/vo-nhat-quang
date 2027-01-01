import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import tailwind from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

const base = '/portfolio';

export default defineConfig({
  site: 'https://vonhatwang.github.io',
  base,
  output: 'static',
  redirects: {
    '/projects/wangdefender': `${base}/#projects`,
    '/achievements/wangdefender': `${base}/#achievements`,
  },
  markdown: {
    processor: satteri({
      features: {
        gfm: true,
        math: true,
        attributes: true,
        directive: true,
        superscript: true,
        subscript: true,
        wikilinks: true,
        definitionList: true,
        rawHtml: true,
      },
    }),
  },
  integrations: [sitemap()],
  vite: { plugins: [tailwind()] },
});
