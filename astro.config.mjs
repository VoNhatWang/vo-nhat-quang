import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import tailwind from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import Hypher from 'hypher';
import hyphenationEn from 'hyphenation.en-us';

const base = '/portfolio';
const site = 'https://vonhatwang.github.io';
const siteOrigin = new URL(site).origin;

const hyphenator = new Hypher(hyphenationEn);
const softHyphen = '\u00AD';
const ignoredTextParents = new Set(['code', 'pre', 'a', 'script', 'style', 'kbd', 'samp']);

function isIgnoredTextParent(tagName) {
  return ignoredTextParents.has(tagName) || /^h[1-6]$/.test(tagName);
}

function hyphenateAsciiWords(text) {
  return text.replace(/[A-Za-z]{7,}/g, (word) => {
    if (word === word.toUpperCase()) return word;
    const parts = hyphenator.hyphenate(word);
    return parts.length > 1 ? parts.join(softHyphen) : word;
  });
}

// Insert soft hyphens into English/technical words and zero-width break points
// at camelCase boundaries and separators. Vietnamese syllables are already
// separated by spaces, so they stay intact while borrowed technical terms and
// inline code become breakable instead of stretching justified lines.
function addTextBreaks(text) {
  const nodes = [];
  let buffer = '';

  const flush = () => {
    if (!buffer) return;
    nodes.push({ type: 'text', value: hyphenateAsciiWords(buffer) });
    buffer = '';
  };

  const addBreak = () => {
    flush();
    nodes.push({ type: 'element', tagName: 'wbr', properties: {}, children: [] });
  };

  for (let index = 0; index < text.length; index++) {
    const character = text[index];

    if (index > 0 && /[a-z]/.test(text[index - 1]) && /[A-Z]/.test(character)) {
      addBreak();
    }

    buffer += character;

    if (
      (character === '/' ||
        character === '_' ||
        character === '-' ||
        character === '=' ||
        character === '(' ||
        character === ')' ||
        character === ',' ||
        character === ';' ||
        character === ':') &&
      index < text.length - 1 &&
      !/\s/.test(text[index + 1])
    ) {
      addBreak();
    }
  }

  flush();
  return nodes;
}

function addClass(node, ctx, className) {
  const existing = node.properties?.className;
  const classes = new Set();

  if (Array.isArray(existing)) {
    for (const value of existing) {
      if (typeof value === 'string') classes.add(value);
    }
  } else if (typeof existing === 'string') {
    for (const value of existing.split(/\s+/)) {
      if (value) classes.add(value);
    }
  }

  if (classes.has(className)) return;
  classes.add(className);
  ctx.setProperty(node, 'className', [...classes]);
}

const contentEnhancements = {
  name: 'content-enhancements',
  element: {
    filter: ['code', 'a'],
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

      if (node.tagName === 'code') {
        const parent = ctx.parent(node);
        if (parent?.type === 'element' && parent.tagName === 'pre') return;
      }

      const text = ctx.textContent(node);
      const canBreakAnywhere =
        node.tagName === 'code'
          ? text.length >= 10
          : !/\s/.test(text) && text.length >= 12;

      if (canBreakAnywhere) addClass(node, ctx, 'break-anywhere');
    },
  },
  text(node, ctx) {
    const value = node.value;
    if (!value || !value.trim()) return;

    let ancestor = ctx.parent(node);
    while (ancestor) {
      if (ancestor.type === 'element' && isIgnoredTextParent(ancestor.tagName)) return;
      ancestor = ctx.parent(ancestor);
    }

    const nodes = addTextBreaks(value);
    if (nodes.length === 1 && nodes[0].type === 'text' && nodes[0].value === value) return;
    ctx.replaceNode(node, nodes);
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
      hastPlugins: [contentEnhancements],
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
