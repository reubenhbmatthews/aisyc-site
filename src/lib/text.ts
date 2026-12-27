import { localise, type Lang } from './i18n';

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Only lets ordinary links through. */
export function safeUrl(url?: string | null): string {
  const u = (url ?? '').trim();
  return /^(https?:\/\/|mailto:|\/(?!\/)|#)/i.test(u) ? u : '';
}

/**
 * Turns editor text into HTML: line breaks, **bold** and [link text](address).
 * Links to our own pages stay in the reader's language.
 * With `newTab`, links to other sites open in a new tab.
 * Plain [square brackets] are left alone, because they mark placeholders.
 */
export function rich(value: unknown, lang: Lang = 'en', newTab = false): string {
  return escape(String(value ?? '').trim())
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (all, label, url) => (safeUrl(url) ? `<a href="${localise(url, lang)}"${label.startsWith('http') ? ' dir="ltr"' : ''}${newTab && /^https?:/i.test(url) ? ' target="_blank" rel="noopener"' : ''}>${label}</a>` : all))
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\r?\n/g, '<br>');
}

/** Splits text into paragraphs at blank lines. */
export const paragraphs = (value: unknown): string[] =>
  String(value ?? '').split(/\r?\n\s*\r?\n/).map((p) => p.trim()).filter(Boolean);

/** JSON that is safe to print inside a <script> tag. */
export const inlineJson = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');
