import { usePathname } from 'next/navigation';

import { defaultLocale, type Locale } from '@/i18n/config';
import { extractLocaleFromPath, normalizeLocale } from '@/utils/locale';

/**
 * 현재 로케일을 가져오는 훅
 */
export const useLocale = (): Locale => {
  const pathname = usePathname();

  // URL에서 로케일 추출
  const extractedLocale = extractLocaleFromPath(pathname);

  // 유효한 로케일인지 확인하고, 아니면 기본 로케일 반환
  return extractedLocale ? normalizeLocale(extractedLocale) : defaultLocale;
};
