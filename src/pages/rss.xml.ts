import type { APIRoute } from 'astro';

import { absoluteUrl, SITE_NAME } from '../lib/seo';
import { getWriteups } from '../lib/writeups';

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export const GET: APIRoute = async () => {
  const writeups = await getWriteups();
  const latestDate = writeups.reduce<Date | undefined>((latest, entry) => {
    const date = entry.data.date;
    if (!date) return latest;
    return !latest || date > latest ? date : latest;
  }, undefined);

  const items = writeups.map((entry) => {
    const link = absoluteUrl(`write-ups/${entry.id}/`);
    const pubDate = entry.data.date ? `<pubDate>${entry.data.date.toUTCString()}</pubDate>` : '';
    return [
      '<item>',
      `<title>${escapeXml(entry.data.title)}</title>`,
      `<link>${escapeXml(link)}</link>`,
      `<guid isPermaLink="true">${escapeXml(link)}</guid>`,
      `<description>${escapeXml(entry.data.description)}</description>`,
      pubDate,
      '</item>',
    ].join('');
  }).join('');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '<channel>',
    `<title>${escapeXml(`${SITE_NAME} — CTF Write-ups`)}</title>`,
    `<link>${escapeXml(absoluteUrl('write-ups/'))}</link>`,
    '<description>Web security CTF write-ups and security research notes.</description>',
    '<language>vi</language>',
    `<lastBuildDate>${latestDate ? latestDate.toUTCString() : new Date().toUTCString()}</lastBuildDate>`,
    `<generator>${escapeXml(SITE_NAME)}</generator>`,
    `<atom:link href="${escapeXml(absoluteUrl('rss.xml'))}" rel="self" type="application/rss+xml" />`,
    items,
    '</channel>',
    '</rss>',
  ].join('');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
