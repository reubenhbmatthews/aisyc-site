const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Only lets ordinary links through. */
export function safeUrl(url?: string | null): string {
  const u = (url ?? '').trim();
  return /^(https?:\/\/|mailto:|\/(?!\/)|#)/i.test(u) ? u : '';
}

/**
 * Turns editor text into HTML: line breaks, **bold** and [link text](address).
 * Plain [square brackets] are left alone, because they mark placeholders.
 */
export function rich(value: unknown): string {
  return escape(String(value ?? '').trim())
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (all, label, url) => (safeUrl(url) ? `<a href="${url}">${label}</a>` : all))
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\r?\n/g, '<br>');
}

/** Splits text into paragraphs at blank lines. */
export const paragraphs = (value: unknown): string[] =>
  String(value ?? '').split(/\r?\n\s*\r?\n/).map((p) => p.trim()).filter(Boolean);

/** JSON that is safe to print inside a <script> tag. */
export const inlineJson = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c');
