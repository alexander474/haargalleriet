/**
 * The site has one URL per language: Norwegian at the root (/about) and
 * English under /en (/en/about). The language always comes from the URL.
 */
export type Lang = 'no' | 'en';

export const DEFAULT_LANG: Lang = 'no';

export const SITE_URL = 'https://www.haargallerietfagernes.no';

const EN_PREFIX = /^\/en(?=\/|$)/;

/** Path without query string or fragment. */
function pathOnly(url: string): string {
  return url.split(/[?#]/)[0] || '/';
}

/** Language of a URL such as "/en/about?x=1". */
export function langFromUrl(url: string): Lang {
  return EN_PREFIX.test(pathOnly(url)) ? 'en' : 'no';
}

/** The page path without language prefix: "/en/about" -> "/about", "/en" -> "/". */
export function pagePath(url: string): string {
  const path = pathOnly(url).replace(EN_PREFIX, '').replace(/\/$/, '');
  return path || '/';
}

/** The URL of a page in the given language: ("/about", "en") -> "/en/about". */
export function localizePath(path: string, lang: Lang): string {
  const page = pagePath(path);
  if (lang === 'no') return page;
  return page === '/' ? '/en' : `/en${page}`;
}

/** Whether the visitor's browser prefers Norwegian (no, nb, nn). */
export function browserPrefersNorwegian(languages: readonly string[]): boolean {
  const first = (languages[0] ?? '').toLowerCase();
  return /^(no|nb|nn)\b/.test(first);
}
