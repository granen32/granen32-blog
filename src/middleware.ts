import createMiddleware from 'next-intl/middleware';

import { defaultLocale, locales } from './i18n/config';

export default createMiddleware({
  // 지원하는 로케일 목록
  locales,

  // 기본 로케일
  defaultLocale,

  // 로케일 감지 설정 (브라우저 언어 감지 비활성화)
  localeDetection: false,

  // 로케일이 URL에 포함되지 않은 경우 기본 로케일로 리다이렉트
  localePrefix: 'as-needed',
});

export const config = {
  // 미들웨어가 실행될 경로 패턴
  matcher: [
    // 모든 경로에 대해 실행하되, 다음은 제외:
    // - api (API routes)
    // - _next/static (static files)
    // - _next/image (image optimization files)
    // - favicon.ico (favicon file)
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};

