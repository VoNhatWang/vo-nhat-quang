import type { APIRoute } from 'astro';

import { profile } from '../data/profile';

export const GET: APIRoute = () => {
  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;

  const manifest = {
    name: `${profile.name} | ${profile.alias}`,
    short_name: profile.alias,
    description: profile.description,
    start_url: base,
    scope: base,
    display: 'standalone',
    background_color: '#090b0a',
    theme_color: '#090b0a',
    icons: [
      {
        src: `${base}favicon.svg`,
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
      {
        src: `${base}icon-192.png`,
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: `${base}icon-512.png`,
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: `${base}icon-512.png`,
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };

  return new Response(JSON.stringify(manifest, null, 2), {
    headers: {
      'Content-Type': 'application/manifest+json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
