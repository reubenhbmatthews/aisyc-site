// The languages of the site. English lives at /, the others at /es/, /fr/ and so on.
export const LANGS = {
  en: { name: 'English', html: 'en', locale: 'en-GB', rtl: false },
  es: { name: 'Español', html: 'es', locale: 'es', rtl: false },
  zh: { name: '中文', html: 'zh-Hans', locale: 'zh-CN', rtl: false },
  ar: { name: 'العربية', html: 'ar', locale: 'ar-u-nu-latn', rtl: true },
  fr: { name: 'Français', html: 'fr', locale: 'fr', rtl: false },
  pt: { name: 'Português', html: 'pt-BR', locale: 'pt-BR', rtl: false },
} as const;

export type Lang = keyof typeof LANGS;
export const langCodes = Object.keys(LANGS) as Lang[];

/** Builds every page once per language. Used by the files in src/pages/[...lang]. */
export const langPaths = () => langCodes.map((l) => ({ params: { lang: l === 'en' ? undefined : l } }));

/** The language of the page at this address. */
export function langOf(url: URL): Lang {
  const first = url.pathname.split('/')[1];
  return first !== 'en' && first in LANGS ? (first as Lang) : 'en';
}

/** The address without its language: /es/about/ becomes /about/. */
export function basePath(url: URL): string {
  const lang = langOf(url);
  const path = lang === 'en' ? url.pathname : url.pathname.slice(lang.length + 1);
  return path.startsWith('/404') ? '/' : path || '/';
}

/** Points a link to one of our pages at the same page in this language. Files and other sites are left alone. */
export function localise(path: string, lang: Lang): string {
  return lang === 'en' || !/^\/(?!\/|files\/|images\/|_astro\/)/.test(path) ? path : `/${lang}${path}`;
}
