import { defaultLocale, languages, locales, type Locale } from './ui';

export function isLocale(value: string): value is Locale {
  return value in languages;
}

export function getLocaleFromUrl(url: URL): Locale {
  const [, maybeLocale] = url.pathname.split('/');
  if (maybeLocale && isLocale(maybeLocale)) {
    return maybeLocale;
  }
  return defaultLocale;
}

/** Path segments without a leading locale prefix. */
function stripLocaleSegments(path: string): string[] {
  const clean = path.replace(/^\/+/, '').replace(/\/+$/, '');
  const segments = clean ? clean.split('/') : [];
  if (segments[0] && isLocale(segments[0])) {
    segments.shift();
  }
  return segments;
}

/** Swap (or add/remove) the locale while keeping the rest of the path. */
export function localizedPath(path: string, locale: Locale): string {
  const segments = stripLocaleSegments(path);

  if (locale === defaultLocale) {
    if (segments.length === 0) return '/';
    return `/${segments.join('/')}/`;
  }

  if (segments.length === 0) return `/${locale}/`;
  return `/${locale}/${segments.join('/')}/`;
}

export function pagePath(locale: Locale, page: '' | 'about' | 'services' | 'contact' = ''): string {
  if (locale === defaultLocale) {
    if (!page) return '/';
    return `/${page}/`;
  }
  if (!page) return `/${locale}/`;
  return `/${locale}/${page}/`;
}

export { locales, defaultLocale };
