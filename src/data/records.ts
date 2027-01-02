import { z } from 'astro/zod';

import rawCertificates from './certificates.json';
import rawCves from './cves.json';

const certificateSchema = z.object({
  title: z.string().min(1),
  issuer: z.string().min(1),
  issued: z.iso.date(),
  url: z.url().optional(),
});

const cveSchema = z.object({
  cve: z.string().regex(/^CVE-\d{4}-\d{4,}$/),
  title: z.string().min(1),
  url: z.url(),
});

export const certificates = z.array(certificateSchema)
  .parse(rawCertificates)
  .sort((a, b) => b.issued.localeCompare(a.issued));

export const cves = z.array(cveSchema)
  .parse(rawCves)
  .sort((a, b) => b.cve.localeCompare(a.cve, undefined, { numeric: true }));
