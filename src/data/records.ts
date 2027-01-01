import { z } from 'astro/zod';

import rawCertificates from './certificates.json';
import rawCves from './cves.json';

export const certificates = z.array(z.object({
  title: z.string(),
  issuer: z.string(),
  issued: z.iso.date(),
  url: z.url().optional(),
})).parse(rawCertificates);

export const cves = z.array(z.object({
  cve: z.string().regex(/^CVE-\d{4}-\d{4,}$/),
  title: z.string(),
  url: z.url(),
})).parse(rawCves);
