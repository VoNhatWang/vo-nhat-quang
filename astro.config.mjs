import sitemap from '@astrojs/sitemap';
import tailwind from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

const base = '/vo-nhat-quang';

export default defineConfig({
  site: 'https://vonhatwang.github.io',
  base,
  output: 'static',
  redirects: { '/projects/wangdefender': `${base}/achievements/wangdefender/` },
  integrations: [sitemap()],
  vite: { plugins: [tailwind()] },
});
