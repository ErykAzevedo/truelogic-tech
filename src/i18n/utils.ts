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

/** Swap the locale segment while keeping the rest of the path. */
export function localizedPath(path: string, locale: Locale): string {
  const clean = path.replace(/^\/+/, '').replace(/\/+$/, '');
  const segments = clean ? clean.split('/') : [];

  if (segments[0] && isLocale(segments[0])) {
    segments[0] = locale;
  } else {
    segments.unshift(locale);
  }

  return `/${segments.join('/')}/`.replace(/\/+/g, '/');
}

export function pagePath(locale: Locale, page: '' | 'about' | 'services' | 'contact' = ''): string {
  if (!page) return `/${locale}/`;
  return `/${locale}/${page}/`;
}

export { locales, defaultLocale };
