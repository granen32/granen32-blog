import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useEffect } from 'react';

import { type Locale } from '@/i18n/config';
import {
  initializeLocale,
  localeActions,
  setupLocaleListeners,
  useLocaleStore,
} from '@/store/localeStore';
import { getLocalizedPath, removeLocaleFromPath } from '@/utils/locale';

/**
 * 언어 상태를 관리하는 커스텀 훅
 */
export const useLocaleState = () => {
  const { currentLocale, isChanging, setLocale, setChanging } =
    useLocaleStore();

  return {
    currentLocale,
    isChanging,
    setLocale,
    setChanging,
  };
};

/**
 * 언어 변경을 위한 커스텀 훅
 */
export const useLocaleActions = () => {
  const router = useRouter();
  const pathname = usePathname();

  const changeLocale = useCallback(
    (locale: Locale) => {
      // 현재 경로에서 로케일 제거
      const pathWithoutLocale = removeLocaleFromPath(pathname);

      // 새로운 로케일로 경로 생성
      const newPath = getLocalizedPath(pathWithoutLocale, locale);

      // 언어 변경 액션 실행
      localeActions.changeLocale(locale);

      // 페이지 이동
      router.push(newPath);
    },
    [router, pathname]
  );

  return {
    changeLocale,
  };
};

/**
 * 언어 초기화를 위한 커스텀 훅
 */
export const useLocaleInitialization = () => {
  useEffect(() => {
    // 클라이언트 사이드에서만 실행
    if (typeof window === 'undefined') return;

    // 언어 초기화
    initializeLocale();

    // 언어 변경 이벤트 리스너 설정
    const unsubscribe = setupLocaleListeners();

    return () => {
      unsubscribe?.();
    };
  }, []);
};

/**
 * 언어 변경 감지를 위한 커스텀 훅
 */
export const useLocaleChangeListener = (callback: (locale: Locale) => void) => {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleLocaleChange = (event: CustomEvent) => {
      callback(event.detail.locale);
    };

    window.addEventListener(
      'localeChanged',
      handleLocaleChange as EventListener
    );

    return () => {
      window.removeEventListener(
        'localeChanged',
        handleLocaleChange as EventListener
      );
    };
  }, [callback]);
};

/**
 * 언어 상태와 액션을 모두 포함한 통합 훅
 */
export const useLocale = () => {
  const state = useLocaleState();
  const actions = useLocaleActions();

  return {
    ...state,
    ...actions,
  };
};
