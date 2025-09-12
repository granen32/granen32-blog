import { defaultLocale, type Locale, locales } from '@/i18n/config';

/**
 * 로케일이 유효한지 확인
 */
export const isValidLocale = (locale: string): locale is Locale => {
  return locales.includes(locale as Locale);
};

/**
 * 로케일을 정규화 (유효하지 않으면 기본 로케일 반환)
 */
export const normalizeLocale = (locale: string): Locale => {
  return isValidLocale(locale) ? locale : defaultLocale;
};

/**
 * 브라우저 언어 감지
 */
export const detectBrowserLocale = (): Locale => {
  if (typeof window === 'undefined') return defaultLocale;

  const browserLocale = window.navigator.language.split('-')[0];
  return normalizeLocale(browserLocale ?? '');
};

/**
 * 로케일별 URL 경로 생성
 */
export const getLocalizedPath = (path: string, locale: Locale): string => {
  // 경로가 이미 로케일을 포함하고 있는지 확인
  const currentLocale = extractLocaleFromPath(path);
  const pathWithoutLocale = currentLocale ? removeLocaleFromPath(path) : path;

  // 경로가 '/'로 시작하지 않으면 '/' 추가
  const normalizedPath = pathWithoutLocale.startsWith('/')
    ? pathWithoutLocale
    : `/${pathWithoutLocale}`;

  // 기본 로케일인 경우 로케일 없이 반환 (next-intl의 localePrefix: 'as-needed' 설정과 일치)
  if (locale === defaultLocale) {
    return normalizedPath;
  }

  // 로케일을 경로에 추가
  return `/${locale}${normalizedPath}`;
};

/**
 * 로케일 제거 (URL에서 로케일 부분 제거)
 */
export const removeLocaleFromPath = (path: string): string => {
  // 경로가 '/'로 시작하지 않으면 '/' 추가
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  for (const locale of locales) {
    if (normalizedPath.startsWith(`/${locale}/`)) {
      const result = normalizedPath.slice(`/${locale}`.length);
      return result || '/';
    }
    if (normalizedPath === `/${locale}`) {
      return '/';
    }
  }
  return normalizedPath;
};

/**
 * 로케일 추출 (URL에서 로케일 부분 추출)
 */
export const extractLocaleFromPath = (path: string): Locale | null => {
  // 경로가 '/'로 시작하지 않으면 '/' 추가
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;

  for (const locale of locales) {
    if (
      normalizedPath.startsWith(`/${locale}/`) ||
      normalizedPath === `/${locale}`
    ) {
      return locale;
    }
  }
  return null;
};
