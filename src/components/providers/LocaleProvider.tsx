'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

import { defaultLocale } from '@/i18n/config';
import {
  initializeLocale,
  setupLocaleListeners,
  useLocaleStore,
} from '@/store/localeStore';
import { extractLocaleFromPath, normalizeLocale } from '@/utils/locale';

interface LocaleProviderProps {
  children: React.ReactNode;
}

/**
 * 언어 상태를 전역으로 관리하는 Provider 컴포넌트
 */
export const LocaleProvider: React.FC<LocaleProviderProps> = ({ children }) => {
  const pathname = usePathname();
  const { setLocale } = useLocaleStore();

  useEffect(() => {
    // 클라이언트 사이드에서만 실행
    if (typeof window === 'undefined') return;

    // URL에서 로케일 추출
    const extractedLocale = extractLocaleFromPath(pathname);
    const normalizedLocale = extractedLocale
      ? normalizeLocale(extractedLocale)
      : defaultLocale;

    // 현재 스토어의 로케일과 다르면 업데이트
    const currentLocale = useLocaleStore.getState().currentLocale;
    if (normalizedLocale !== currentLocale) {
      setLocale(normalizedLocale);
    }

    // 언어 초기화 (브라우저 언어 감지)
    initializeLocale();

    // 언어 변경 이벤트 리스너 설정
    const unsubscribe = setupLocaleListeners();

    return () => {
      unsubscribe?.();
    };
  }, [pathname, setLocale]);

  return <>{children}</>;
};
