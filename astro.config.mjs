import sitemap from '@astrojs/sitemap';
import tailwind from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://vonhatwang.github.io',
  base: '/vo-nhat-quang',
  output: 'static',
  integrations: [sitemap()],
  vite: { plugins: [tailwind()] },
});
