import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { defaultLocale, locales, type Locale } from '@/i18n/config';

interface LocaleState {
  currentLocale: Locale;
  isChanging: boolean;
  setLocale: (locale: Locale) => void;
  setChanging: (changing: boolean) => void;
  reset: () => void;
}

export const useLocaleStore = create<LocaleState>()(
  persist(
    set => ({
      currentLocale: defaultLocale,
      isChanging: false,

      setLocale: (locale: Locale) => {
        // 유효한 로케일인지 확인
        if (!locales.includes(locale)) {
          console.warn(
            `Invalid locale: ${locale}. Using default locale: ${defaultLocale}`
          );
          return;
        }

        set({ currentLocale: locale });
      },

      setChanging: (changing: boolean) => {
        set({ isChanging: changing });
      },

      reset: () => {
        set({
          currentLocale: defaultLocale,
          isChanging: false,
        });
      },
    }),
    {
      name: 'locale-storage', // localStorage 키
      partialize: state => ({
        currentLocale: state.currentLocale,
      }), // currentLocale만 persist
    }
  )
);

// 언어 변경을 위한 액션들
export const localeActions = {
  changeLocale: (locale: Locale) => {
    const { setLocale, setChanging } = useLocaleStore.getState();

    setChanging(true);
    setLocale(locale);

    // 언어 변경 완료 후 상태 리셋
    setTimeout(() => {
      setChanging(false);
    }, 100);
  },

  getCurrentLocale: () => {
    return useLocaleStore.getState().currentLocale;
  },

  isLocaleChanging: () => {
    return useLocaleStore.getState().isChanging;
  },
};

// 언어 감지 및 초기화
export const initializeLocale = () => {
  if (typeof window === 'undefined') return;

  const { currentLocale, setLocale } = useLocaleStore.getState();

  // 기본 로케일이 설정되지 않은 경우에만 기본 로케일로 설정
  if (currentLocale === defaultLocale) {
    // 브라우저 언어 감지 비활성화 - 항상 기본 로케일(한국어) 사용
    setLocale(defaultLocale);
  }
};

// 언어 변경 이벤트 리스너
export const setupLocaleListeners = () => {
  if (typeof window === 'undefined') return;

  // 언어 변경 시 이벤트 발생
  const unsubscribe = useLocaleStore.subscribe(state => {
    const locale = state.currentLocale;
    // 커스텀 이벤트 발생
    window.dispatchEvent(
      new window.CustomEvent('localeChanged', {
        detail: { locale },
      })
    );
  });

  return unsubscribe;
};
