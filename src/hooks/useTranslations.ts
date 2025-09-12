import { useTranslations as useNextIntlTranslations } from 'next-intl';

/**
 * 번역 함수를 가져오는 훅
 * @param namespace - 번역 네임스페이스 (예: 'common', 'navigation')
 */
export const useTranslations = (namespace?: string) => {
  return useNextIntlTranslations(namespace);
};

/**
 * 특정 네임스페이스의 번역을 가져오는 훅들
 */
export const useCommonTranslations = () => useTranslations('common');
export const useNavigationTranslations = () => useTranslations('navigation');
export const useAuthTranslations = () => useTranslations('auth');
export const usePhotobookTranslations = () => useTranslations('photobook');
export const useFormTranslations = () => useTranslations('forms');
export const useErrorTranslations = () => useTranslations('errors');
