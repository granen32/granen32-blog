import { getRequestConfig, RequestConfig } from 'next-intl/server';
import { notFound } from 'next/navigation';

// 지원하는 언어 목록
export const locales = ['ko', 'en'] as const;
export type Locale = (typeof locales)[number];

// 기본 언어
export const defaultLocale: Locale = 'ko';

export default getRequestConfig(async (params): Promise<RequestConfig> => {
  const locale = params.locale ?? defaultLocale;

  // 지원하지 않는 언어인 경우 404 페이지로 리다이렉트
  if (!locales.includes(locale as never)) {
    notFound();
  }

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
