import React, {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

import { TextareaProps } from './types';

import { cn } from '@/utils/cn';

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      placeholder,
      className = '',
      value,
      defaultValue,
      onChange: controlledOnChange,
      disabled = false,
      required = false,
      error,
      helperText,
      rows = 3,
      maxRows,
      minLength,
      maxLength,
      autoResize = false,
      readOnly = false,
      autoFocus = false,
      name,
      id,
    },
    ref
  ) => {
    const [internalValue, setInternalValue] = useState(defaultValue || '');
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    // Controlled vs Uncontrolled 구분
    const isControlled = value !== undefined;
    const currentValue = isControlled ? value : internalValue;

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      if (controlledOnChange) {
        controlledOnChange(e);
      } else {
        setInternalValue(e.target.value);
      }
    };

    // 자동 리사이즈 기능
    const adjustHeight = useCallback(() => {
      const textarea = textareaRef.current;
      if (!textarea || !autoResize || typeof window === 'undefined') return;

      // 높이를 초기화하여 스크롤 높이를 정확히 측정
      textarea.style.height = 'auto';

      const scrollHeight = textarea.scrollHeight;

      // 기본 라인 높이 (px 단위)
      // Tailwind CSS의 기본 line-height는 1.5이고, text-base(16px) 기준으로 24px
      const lineHeight = 24;

      const minHeight = rows * lineHeight;
      const maxHeight = maxRows ? maxRows * lineHeight : scrollHeight;

      const newHeight = Math.min(Math.max(scrollHeight, minHeight), maxHeight);
      textarea.style.height = `${newHeight}px`;
    }, [autoResize, rows, maxRows]);

    useEffect(() => {
      adjustHeight();
    }, [adjustHeight, currentValue]);

    const textareaId =
      id ||
      (label
        ? `textarea-${label.toLowerCase().replace(/\s+/g, '-')}`
        : undefined);

    return (
      <div className='w-full'>
        {label && (
          <label
            htmlFor={textareaId}
            className='block text-sm font-medium text-primary mb-1'
          >
            {label}
            {required && <span className='text-red-500 ml-1'>*</span>}
          </label>
        )}
        <textarea
          ref={ref || textareaRef}
          id={textareaId}
          name={name}
          value={value ? value : currentValue}
          defaultValue={!isControlled ? currentValue : undefined}
          onChange={handleChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          readOnly={readOnly}
          autoFocus={autoFocus}
          rows={autoResize ? 1 : rows}
          minLength={minLength}
          maxLength={maxLength}
          className={cn(
            'w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none',
            error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300',
            disabled
              ? 'bg-gray-100 cursor-not-allowed'
              : 'hover:border-gray-400',
            readOnly && 'bg-gray-50 cursor-default',
            autoResize && 'overflow-hidden',
            className
          )}
          style={autoResize ? { minHeight: `${rows * 1.5}em` } : undefined}
          aria-label={label || placeholder}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={
            error
              ? `${textareaId}-error`
              : helperText
                ? `${textareaId}-helper`
                : undefined
          }
        />
        {maxLength && (
          <div className='mt-1 text-right text-xs text-gray-500'>
            {currentValue.length} / {maxLength}
          </div>
        )}
        {error && (
          <p id={`${textareaId}-error`} className='mt-1 text-sm text-red-600'>
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={`${textareaId}-helper`} className='mt-1 text-sm text-gray-500'>
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
