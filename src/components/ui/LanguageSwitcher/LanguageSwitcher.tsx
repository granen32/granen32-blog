'use client';

import React, { useEffect, useRef, useState } from 'react';

import { useLocale, useLocaleInitialization } from '@/hooks/useLocaleStore';
import { useNavigationTranslations } from '@/hooks/useTranslations';
import { localeFlags, localeNames, locales, type Locale } from '@/i18n/config';
import { cn } from '@/utils/cn';

interface LanguageSwitcherProps {
  className?: string;
  showFlags?: boolean;
  showNames?: boolean;
  variant?: 'dropdown' | 'buttons';
}

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  className,
  showFlags = true,
  showNames = true,
  variant = 'dropdown',
}) => {
  const { currentLocale, isChanging, changeLocale } = useLocale();
  const t = useNavigationTranslations();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  // 언어 초기화
  useLocaleInitialization();

  // 외부 클릭 감지
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleClickOutside = (event: Event) => {
      const target = event.target as Node;
      if (
        isOpen &&
        dropdownRef.current &&
        buttonRef.current &&
        !dropdownRef.current.contains(target) &&
        !buttonRef.current.contains(target)
      ) {
        setIsOpen(false);
      }
    };

    // ESC 키로 드롭다운 닫기
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleLanguageChange = (newLocale: Locale) => {
    try {
      // 현재 로케일과 동일한 경우 아무것도 하지 않음
      if (newLocale === currentLocale) {
        setIsOpen(false);
        return;
      }

      console.log('🔍 언어 변경 디버깅:');
      console.log('현재 로케일:', currentLocale);
      console.log('새 로케일:', newLocale);

      // Zustand 스토어를 통한 언어 변경
      changeLocale(newLocale);
      setIsOpen(false);
    } catch (error) {
      console.error('언어 변경 중 오류 발생:', error);
      // 에러가 발생해도 드롭다운은 닫기
      setIsOpen(false);
    }
  };

  const currentLocaleInfo = {
    locale: currentLocale,
    name: localeNames[currentLocale],
    flag: localeFlags[currentLocale],
  };

  if (variant === 'buttons') {
    return (
      <div className={cn('flex gap-2', className)}>
        {locales.map(locale => (
          <button
            key={locale}
            onClick={() => handleLanguageChange(locale)}
            className={cn(
              'flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors',
              'hover:bg-gray-100 ',
              'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
              currentLocale === locale
                ? 'bg-blue-100 text-blue-700  '
                : 'text-primary '
            )}
            aria-label={`${t('language')} ${localeNames[locale]}`}
            aria-pressed={currentLocale === locale}
            type="button"
          >
            {showFlags && (
              <span className="text-lg">{localeFlags[locale]}</span>
            )}
            {showNames && <span>{localeNames[locale]}</span>}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className={cn('relative', className)} ref={dropdownRef}>
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors',
          'bg-white  border border-gray-300 ',
          'hover:bg-gray-50 ',
          'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
          isChanging && 'opacity-50 cursor-not-allowed'
        )}
        aria-label={t('language')}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        type="button"
      >
        {isChanging ? (
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-gray-300 border-t-blue-500 rounded-full animate-spin" />
            <span className="text-sm">Changing...</span>
          </div>
        ) : (
          <>
            {showFlags && (
              <span className="text-lg">{currentLocaleInfo.flag}</span>
            )}
            {showNames && <span>{currentLocaleInfo.name}</span>}
            <svg
              className={cn(
                'w-4 h-4 transition-transform',
                isOpen ? 'rotate-180' : ''
              )}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </>
        )}
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />

          {/* Dropdown */}
          <div
            className="absolute right-0 mt-2 w-48 bg-white  border border-gray-300  rounded-md shadow-lg z-20"
            role="listbox"
            aria-label={t('language')}
          >
            <div className="py-1">
              {locales.map(locale => (
                <button
                  key={locale}
                  onClick={() => handleLanguageChange(locale)}
                  className={cn(
                    'w-full flex items-center gap-3 px-4 py-2 text-sm text-left transition-colors',
                    'hover:bg-gray-100 ',
                    'focus:outline-none focus:bg-gray-100 ',
                    currentLocale === locale
                      ? 'bg-blue-50 text-blue-700 '
                      : 'text-primary '
                  )}
                  role="option"
                  aria-selected={currentLocale === locale}
                  type="button"
                >
                  {showFlags && (
                    <span className="text-lg">{localeFlags[locale]}</span>
                  )}
                  {showNames && <span>{localeNames[locale]}</span>}
                  {currentLocale === locale && (
                    <svg
                      className="w-4 h-4 ml-auto"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default LanguageSwitcher;
