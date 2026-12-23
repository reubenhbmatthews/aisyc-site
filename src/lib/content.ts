import { getCollection, getEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';

/** The text of one page, from src/content/pages. */
export async function getPage(id: string): Promise<Record<string, any>> {
  const entry = await getEntry('pages', id);
  if (!entry) throw new Error(`Missing content file: src/content/pages/${id}.yml`);
  return entry.data;
}

export async function getSettings() {
  const entry = await getEntry('settings', 'settings');
  if (!entry) throw new Error('Missing content file: src/content/settings.yml');
  return entry.data;
}

const uploads = import.meta.glob<{ default: ImageMetadata }>('/src/uploads/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true,
});

/** Finds an image uploaded in the editor. Returns undefined if none is set. */
export function getUpload(path?: string | null): ImageMetadata | undefined {
  if (!path) return undefined;
  const found = uploads[path]?.default;
  if (!found) console.warn(`[content] Image not found, showing the placeholder instead: ${path}`);
  return found;
}

/** Newest first. */
export async function getEvents() {
  const events = await getCollection('events');
  return events.sort((a, b) => b.data.date.localeCompare(a.data.date) || a.id.localeCompare(b.id));
}

export const today = () => new Date().toISOString().slice(0, 10);

export function dateParts(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  const f = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString('en-GB', { ...o, timeZone: 'UTC' });
  return {
    day: f({ day: '2-digit' }),
    month: f({ month: 'long' }),
    full: f({ day: 'numeric', month: 'long', year: 'numeric' }),
  };
}
