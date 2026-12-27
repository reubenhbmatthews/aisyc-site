import { getCollection, getEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import { LANGS, type Lang } from './i18n';

/**
 * Uses the translation where there is one, and English for anything left empty.
 * Lists are matched by position, unless their translations have an `en` value. Those are matched by
 * the English name, so reordering experts or quotes can never put one person's words next to another's name.
 */
function overlay(english: any, translated: any): any {
  if (translated === undefined || translated === null || translated === '') return english;
  if (Array.isArray(english)) {
    if (!translated.some((x: any) => x?.en)) return english.map((item, i) => overlay(item, translated[i]));
    const nameOf = (item: any) => item?.name ?? item?.person ?? item?.label;
    return english.map((item) => overlay(item, translated.find((x: any) => x?.en === nameOf(item))));
  }
  if (english && typeof english === 'object') {
    const keys = new Set([...Object.keys(english), ...Object.keys(translated)]);
    return Object.fromEntries([...keys].map((k) => [k, overlay(english[k], translated[k])]));
  }
  return translated;
}

/** The text of one page. English is in src/content/pages, translations in src/content/pages/es and so on. */
export async function getPage(id: string, lang: Lang = 'en'): Promise<Record<string, any>> {
  const pages = await getCollection('pages');
  const find = (name: string) => pages.find((p) => p.id === name)?.data;
  const english = find(id);
  if (!english) throw new Error(`Missing content file: src/content/pages/${id}.yml`);
  return lang === 'en' ? english : overlay(english, find(`${lang}/${id}`));
}

/** Buttons, menus and messages that appear across the site. */
export const getUi = (lang: Lang) => getPage('ui', lang) as Promise<Record<string, string>>;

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

export function dateParts(iso: string, lang: Lang = 'en') {
  const d = new Date(`${iso}T00:00:00Z`);
  const f = (o: Intl.DateTimeFormatOptions) => d.toLocaleDateString(LANGS[lang].locale, { ...o, timeZone: 'UTC' });
  return {
    day: iso.slice(8, 10),
    month: f({ month: 'long' }),
    full: f({ day: 'numeric', month: 'long', year: 'numeric' }),
  };
}
