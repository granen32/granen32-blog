'use client';

import React, { useEffect, useRef, useState } from 'react';

import Calendar from './Calendar';
import { DateFormat, DateRange, DateRangePickerProps } from './types';

import { cn } from '@/utils/cn';

const DateRangePicker = ({
  value,
  onChange,
  startPlaceholder = '시작 날짜',
  endPlaceholder = '종료 날짜',
  disabled = false,
  readOnly = false,
  error = false,
  errorMessage,
  label,
  helperText,
  required = false,
  format = 'YYYY-MM-DD',
  minDate,
  maxDate,
  size = 'md',
  variant = 'default',
  className,
  icon,
  open: controlledOpen,
  onOpenChange,
  separator = '~',
}: DateRangePickerProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeInput, setActiveInput] = useState<'start' | 'end' | null>(null);
  const [startValue, setStartValue] = useState('');
  const [endValue, setEndValue] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const startInputRef = useRef<HTMLInputElement>(null);
  const endInputRef = useRef<HTMLInputElement>(null);

  const isControlled = controlledOpen !== undefined;
  const isOpenState = isControlled ? controlledOpen : isOpen;

  const formatDate = (date: Date, format: DateFormat): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    switch (format) {
      case 'YYYY-MM-DD':
        return `${year}-${month}-${day}`;
      case 'MM/DD/YYYY':
        return `${month}/${day}/${year}`;
      case 'DD/MM/YYYY':
        return `${day}/${month}/${year}`;
      case 'YYYY/MM/DD':
        return `${year}/${month}/${day}`;
      default:
        return `${year}-${month}-${day}`;
    }
  };

  const parseDate = (dateString: string): Date | null => {
    if (!dateString) return null;

    let date: Date;
    switch (format) {
      case 'YYYY-MM-DD':
        date = new Date(dateString);
        break;
      case 'MM/DD/YYYY': {
        const parts = dateString.split('/');
        const month = parts[0];
        const day = parts[1];
        const year = parts[2];
        if (!month || !day || !year) return null;
        date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
        break;
      }
      case 'DD/MM/YYYY': {
        const parts = dateString.split('/');
        const day = parts[0];
        const month = parts[1];
        const year = parts[2];
        if (!day || !month || !year) return null;
        date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
        break;
      }
      case 'YYYY/MM/DD': {
        const parts = dateString.split('/');
        const year = parts[0];
        const month = parts[1];
        const day = parts[2];
        if (!year || !month || !day) return null;
        date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
        break;
      }
      default:
        date = new Date(dateString);
    }

    return isNaN(date.getTime()) ? null : date;
  };

  // value가 변경될 때 inputValue 업데이트
  useEffect(() => {
    if (value?.startDate) {
      setStartValue(formatDate(value.startDate, format));
    } else {
      setStartValue('');
    }

    if (value?.endDate) {
      setEndValue(formatDate(value.endDate, format));
    } else {
      setEndValue('');
    }
  }, [value, format]);

  const handleToggle = () => {
    if (disabled || readOnly) return;

    const newOpen = !isOpenState;
    if (!isControlled) {
      setIsOpen(newOpen);
    }
    onOpenChange?.(newOpen);
  };

  const handleDateChange = (date: Date | null) => {
    if (!activeInput) return;

    const newRange: DateRange = {
      startDate: value?.startDate || null,
      endDate: value?.endDate || null,
    };

    if (activeInput === 'start') {
      newRange.startDate = date;
      // 시작 날짜가 종료 날짜보다 늦으면 종료 날짜 초기화
      if (date && newRange.endDate && date > newRange.endDate) {
        newRange.endDate = null;
        setEndValue('');
      }
    } else {
      newRange.endDate = date;
    }

    onChange?.(newRange);

    if (date) {
      if (activeInput === 'start') {
        setStartValue(formatDate(date, format));
        setActiveInput('end');
        endInputRef.current?.focus();
      } else {
        setEndValue(formatDate(date, format));
        setActiveInput(null);
        handleToggle();
      }
    }
  };

  const handleStartInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setStartValue(newValue);

    const parsedDate = parseDate(newValue);
    if (parsedDate) {
      const newRange: DateRange = {
        startDate: parsedDate,
        endDate: value?.endDate || null,
      };
      onChange?.(newRange);
    } else if (newValue === '') {
      const newRange: DateRange = {
        startDate: null,
        endDate: value?.endDate || null,
      };
      onChange?.(newRange);
    }
  };

  const handleEndInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setEndValue(newValue);

    const parsedDate = parseDate(newValue);
    if (parsedDate) {
      const newRange: DateRange = {
        startDate: value?.startDate || null,
        endDate: parsedDate,
      };
      onChange?.(newRange);
    } else if (newValue === '') {
      const newRange: DateRange = {
        startDate: value?.startDate || null,
        endDate: null,
      };
      onChange?.(newRange);
    }
  };

  const handleStartInputFocus = () => {
    if (disabled || readOnly) return;
    setActiveInput('start');
    if (!isControlled) {
      setIsOpen(true);
    }
    onOpenChange?.(true);
  };

  const handleEndInputFocus = () => {
    if (disabled || readOnly) return;
    setActiveInput('end');
    if (!isControlled) {
      setIsOpen(true);
    }
    onOpenChange?.(true);
  };

  const handleInputBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    // 포커스가 컨테이너 밖으로 나갔을 때만 닫기
    if (
      containerRef.current &&
      !containerRef.current.contains(e.relatedTarget as Node)
    ) {
      setActiveInput(null);
      if (!isControlled) {
        setIsOpen(false);
      }
      onOpenChange?.(false);
    }
  };

  // 외부 클릭 감지
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setActiveInput(null);
        if (!isControlled) {
          setIsOpen(false);
        }
        onOpenChange?.(false);
      }
    };

    if (isOpenState) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpenState, isControlled, onOpenChange]);

  const getSizeClasses = (size: string) => {
    const sizeMap = {
      sm: 'h-8 px-3 text-sm',
      md: 'h-10 px-3 text-base',
      lg: 'h-12 px-4 text-lg',
    };
    return sizeMap[size as keyof typeof sizeMap] || sizeMap.md;
  };

  const getVariantClasses = (variant: string) => {
    const variantMap = {
      default:
        'bg-white border-gray-300 focus:border-blue-500 focus:ring-blue-500',
      outlined:
        'bg-transparent border-2 border-gray-300 focus:border-blue-500 focus:ring-blue-500',
      filled:
        'bg-gray-50 border-gray-300 focus:border-blue-500 focus:ring-blue-500',
    };
    return variantMap[variant as keyof typeof variantMap] || variantMap.default;
  };

  const baseClasses =
    'w-full border rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-opacity-50';
  const sizeClasses = getSizeClasses(size);
  const variantClasses = getVariantClasses(variant);
  const errorClasses = error
    ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
    : '';
  const disabledClasses = disabled
    ? 'bg-gray-100 cursor-not-allowed opacity-50'
    : '';

  const inputClasses = cn(
    baseClasses,
    sizeClasses,
    variantClasses,
    errorClasses,
    disabledClasses
  );

  return (
    <div ref={containerRef} className={cn('relative', className)}>
      {label && (
        <label className='block text-sm font-medium text-gray-700 mb-1'>
          {label}
          {required && <span className='text-red-500 ml-1'>*</span>}
        </label>
      )}

      <div className='flex items-center space-x-2'>
        <div className='relative flex-1'>
          <input
            ref={startInputRef}
            type='text'
            value={startValue}
            onChange={handleStartInputChange}
            onFocus={handleStartInputFocus}
            onBlur={handleInputBlur}
            placeholder={startPlaceholder}
            disabled={disabled}
            readOnly={readOnly}
            className={inputClasses}
          />

          <button
            type='button'
            onClick={handleToggle}
            disabled={disabled}
            className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none'
          >
            {icon || (
              <svg
                className='w-5 h-5'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z'
                />
              </svg>
            )}
          </button>

          {isOpenState && activeInput === 'start' && (
            <div className='absolute z-50 mt-1 left-0 bg-white border border-gray-300 rounded-md shadow-lg'>
              <Calendar
                selectedDate={value?.startDate || null}
                onDateChange={handleDateChange}
                minDate={minDate}
                maxDate={maxDate}
              />
            </div>
          )}
        </div>

        <div className='text-gray-400 text-sm font-medium'>{separator}</div>

        <div className='relative flex-1'>
          <input
            ref={endInputRef}
            type='text'
            value={endValue}
            onChange={handleEndInputChange}
            onFocus={handleEndInputFocus}
            onBlur={handleInputBlur}
            placeholder={endPlaceholder}
            disabled={disabled}
            readOnly={readOnly}
            className={inputClasses}
          />

          <button
            type='button'
            onClick={handleToggle}
            disabled={disabled}
            className='absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none'
          >
            {icon || (
              <svg
                className='w-5 h-5'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z'
                />
              </svg>
            )}
          </button>

          {isOpenState && activeInput === 'end' && (
            <div className='absolute z-50 mt-1 left-0 bg-white border border-gray-300 rounded-md shadow-lg'>
              <Calendar
                selectedDate={value?.endDate || null}
                onDateChange={handleDateChange}
                minDate={minDate}
                maxDate={maxDate}
              />
            </div>
          )}
        </div>
      </div>

      {error && errorMessage && (
        <p className='mt-1 text-sm text-red-600'>{errorMessage}</p>
      )}

      {helperText && !error && (
        <p className='mt-1 text-sm text-gray-500'>{helperText}</p>
      )}
    </div>
  );
};

export default DateRangePicker;
