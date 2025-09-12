import { defaultLocale, locales, type Locale } from './request';

export { defaultLocale, locales, type Locale };

// 언어별 표시 이름
export const localeNames: Record<Locale, string> = {
  ko: '한국어',
  en: 'English',
};

// 언어별 플래그 이모지
export const localeFlags: Record<Locale, string> = {
  ko: '🇰🇷',
  en: '🇺🇸',
};

// 언어 감지 및 리다이렉트 설정
export const localeDetection = {
  // 브라우저 언어 감지 활성화
  enabled: true,
  // 기본 언어로 리다이렉트
  redirectToDefaultLocale: true,
};
