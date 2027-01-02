import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import tailwind from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

const base = '/portfolio';
const site = 'https://vonhatwang.github.io';
const siteOrigin = new URL(site).origin;

const breakAfter = new Set(['/', '_', '-', '=', '?', '&', '|', ':', ',', ';', '{', '}', '(', ')', '.']);

// Add zero-width break points inside long inline code, URLs, and technical
// labels so justified text can fill each line instead of stretching spaces
// around unbreakable tokens.
function addWrapOpportunities(text, chunk = true) {
  const children = [];
  let buffer = '';

  const flush = () => {
    if (!buffer) return;
    children.push({ type: 'text', value: buffer });
    buffer = '';
  };

  const addBreak = () => {
    flush();
    children.push({ type: 'element', tagName: 'wbr', properties: {}, children: [] });
  };

  for (let index = 0; index < text.length; index++) {
    const character = text[index];
    buffer += character;

    if (character === ' ') {
      flush();
      continue;
    }

    if (index === text.length - 1) continue;

    if (breakAfter.has(character)) {
      addBreak();
    } else if (chunk && buffer.length >= 8) {
      addBreak();
    }
  }

  flush();
  return children;
}

const inlineCodeWrap = {
  name: 'inline-code-wrap',
  element: {
    filter: ['code', 'a', 'strong'],
    visit(node, ctx) {
      if (node.tagName === 'a') {
        const href = node.properties?.href;
        if (typeof href === 'string' && /^https?:\/\//i.test(href)) {
          try {
            if (new URL(href).origin !== siteOrigin) {
              ctx.setProperty(node, 'target', '_blank');
              const rel = new Set(
                (typeof node.properties?.rel === 'string' ? node.properties.rel : '')
                  .split(/\s+/)
                  .filter(Boolean),
              );
              rel.add('noopener');
              rel.add('noreferrer');
              ctx.setProperty(node, 'rel', [...rel].join(' '));
            }
          } catch {
            // Ignore malformed URLs and leave the link untouched.
          }
        }
      }

      const parent = ctx.parent(node);
      if (
        node.tagName === 'code' &&
        parent?.type === 'element' &&
        parent.tagName === 'pre'
      ) {
        return;
      }

      const children = node.children;
      if (!Array.isArray(children) || children.length === 0 || !children.every((child) => child.type === 'text')) {
        return;
      }

      const text = ctx.textContent(node);
      if (text.length < (node.tagName === 'strong' ? 8 : 16)) return;

      const wrapped = addWrapOpportunities(text, node.tagName !== 'strong');
      if (wrapped.some((child) => child.tagName === 'wbr')) {
        ctx.setField(node, 'children', wrapped);
      }
    },
  },
};

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  redirects: {
    '/achievements/wangdefender': `${base}/#achievements`,
  },
  markdown: {
    processor: satteri({
      hastPlugins: [inlineCodeWrap],
      features: {
        frontmatter: true,
        gfm: true,
        math: true,
        attributes: true,
        directive: true,
        superscript: true,
        subscript: true,
        wikilinks: true,
        definitionList: true,
        smartPunctuation: true,
        rawHtml: true,
      },
    }),
  },
  integrations: [sitemap()],
  vite: { plugins: [tailwind()] },
});
