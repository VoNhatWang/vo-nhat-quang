import { getCollection } from 'astro:content';

export async function getWriteups() {
  const writeups = await getCollection('writeups');
  return writeups.sort((a, b) => b.data.order - a.data.order || a.id.localeCompare(b.id));
}
