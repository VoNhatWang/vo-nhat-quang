import { profile, wangDefender } from '../data/profile';
import { sitePath } from './routes';

export type JsonLd = Record<string, unknown>;

export const SITE_ORIGIN = (import.meta.env.SITE ?? 'https://vonhatwang.github.io').replace(/\/$/, '');
export const SITE_URL = new URL(sitePath(), SITE_ORIGIN).href;
export const OG_IMAGE = new URL(sitePath('og-image.png'), SITE_ORIGIN).href;
export const SITE_NAME = `${profile.name} | ${profile.alias}`;
export const PERSON_ID = `${SITE_URL}#person`;
export const WEBSITE_ID = `${SITE_URL}#website`;

export function absoluteUrl(path = '') {
  return new URL(sitePath(path), SITE_ORIGIN).href;
}

export function absolutePath(pathname: string) {
  return new URL(pathname, SITE_ORIGIN).href;
}

export const personSchema: JsonLd = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: profile.name,
  alternateName: profile.alias,
  url: SITE_URL,
  image: {
    '@type': 'ImageObject',
    url: OG_IMAGE,
    width: 1200,
    height: 630,
  },
  jobTitle: profile.role,
  description: profile.description,
  email: `mailto:${profile.email}`,
  sameAs: [profile.github, profile.linkedin, profile.patchstack],
  knowsAbout: [
    'Web application security',
    'Penetration testing',
    'Capture The Flag',
    'Vulnerability research',
    'Network security',
  ],
};

export const websiteSchema: JsonLd = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE_URL,
  name: SITE_NAME,
  description: profile.description,
  inLanguage: 'en',
  author: { '@id': PERSON_ID },
  publisher: { '@id': PERSON_ID },
};

export function webPageSchema({
  pathname,
  description,
  name = SITE_NAME,
  type = 'WebPage',
}: {
  pathname: string;
  description: string;
  name?: string;
  type?: string;
}): JsonLd {
  const url = absolutePath(pathname);
  const page: JsonLd = {
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: 'en',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': PERSON_ID },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: OG_IMAGE,
      width: 1200,
      height: 630,
    },
  };

  if (type === 'ProfilePage') page.mainEntity = { '@id': PERSON_ID };
  return page;
}

export function breadcrumbSchema(items: { name: string; path?: string }[]): JsonLd {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${absolutePath(items[items.length - 1]?.path ? sitePath(items[items.length - 1].path!) : sitePath())}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path ?? ''),
    })),
  };
}

export function collectionSchema({
  pathname,
  name,
  description,
  items,
}: {
  pathname: string;
  name: string;
  description: string;
  items: { name: string; path?: string; url?: string }[];
}): JsonLd {
  const url = absolutePath(pathname);
  return {
    '@type': 'CollectionPage',
    '@id': `${url}#collection`,
    url,
    name,
    description,
    inLanguage: 'en',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': PERSON_ID },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: item.url ?? absoluteUrl(item.path ?? ''),
      })),
    },
  };
}

export function articleSchema(entry: {
  id: string;
  data: { title: string; description: string; date?: Date; challengeCount?: number };
}): JsonLd {
  const url = absoluteUrl(`write-ups/${entry.id}/`);
  return {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: entry.data.title,
    description: entry.data.description,
    url,
    mainEntityOfPage: { '@id': `${url}#webpage` },
    ...(entry.data.date ? { datePublished: entry.data.date.toISOString() } : {}),
    author: { '@id': PERSON_ID },
    publisher: { '@id': PERSON_ID },
    image: {
      '@type': 'ImageObject',
      url: OG_IMAGE,
      width: 1200,
      height: 630,
    },
    inLanguage: 'vi',
    articleSection: 'CTF Write-ups',
    ...(entry.data.challengeCount ? { keywords: `${entry.data.challengeCount} web security challenges, CTF write-up` } : {}),
  };
}

export function projectSchema(): JsonLd {
  const url = absoluteUrl('projects/wangdefender/');
  return {
    '@type': 'CreativeWork',
    '@id': `${url}#project`,
    name: wangDefender.name,
    headline: `${wangDefender.name} — ${wangDefender.title}`,
    description: wangDefender.summary,
    url,
    mainEntityOfPage: { '@id': `${url}#webpage` },
    author: { '@id': PERSON_ID },
    creator: { '@id': PERSON_ID },
    award: `${wangDefender.award} at ${wangDefender.competition}`,
    genre: 'Network security',
    keywords:
      'WangDefender, XDP, XDS, DDoS mitigation, AES-256-GCM, HMAC-SHA-512, Argon2, Linux kernel tuning, NIC tuning',
    inLanguage: 'en',
    image: {
      '@type': 'ImageObject',
      url: OG_IMAGE,
      width: 1200,
      height: 630,
    },
  };
}

export function serializeJsonLd(nodes: JsonLd[]) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': nodes,
  }).replace(/</g, '\\u003c');
}
