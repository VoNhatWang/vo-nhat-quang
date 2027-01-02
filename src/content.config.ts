import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const writeupSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  challengeCount: z.number().int().positive().optional(),
  date: z.coerce.date().optional(),
  order: z.number().int().default(0),
});

const writeups = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writeups' }),
  schema: writeupSchema,
});

export const collections = { writeups };
