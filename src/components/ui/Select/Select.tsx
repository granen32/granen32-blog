'use client';

import React, { forwardRef, useEffect, useRef, useState } from 'react';

// Select 옵션 타입 정의
export interface SelectOption {
  value: string | number;
  name: string;
  disabled?: boolean;
  description?: string;
}

interface SelectProps {
  label?: string;
  placeholder?: string;
  className?: string;
  options: SelectOption[];
  value?: string | number;
  defaultValue?: string | number;
  onChange?: (value: string | number, option: SelectOption) => void;
  disabled?: boolean;
  required?: boolean;
  error?: string;
  helperText?: string;
  emptyOptionText?: string;
  searchable?: boolean;
  maxHeight?: number;
  ref?: React.RefObject<HTMLDivElement>;
}

const Select = forwardRef<HTMLDivElement, SelectProps>(
  (
    {
      label,
      placeholder,
      className = '',
      options,
      value,
      defaultValue,
      onChange: controlledOnChange,
      disabled = false,
      required = false,
      error,
      helperText,
      emptyOptionText = '선택해주세요',
      searchable = false,
      maxHeight = 200,
    },
    ref
  ) => {
    const [internalValue, setInternalValue] = useState(defaultValue || '');
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const dropdownRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Controlled vs Uncontrolled 구분
    const isControlled = value !== undefined;
    const currentValue = isControlled ? value : internalValue;

    // 현재 선택된 옵션 찾기
    const selectedOption = options.find(
      option => String(option.value) === String(currentValue)
    );

    // 검색 필터링된 옵션들
    const filteredOptions = searchable
      ? options.filter(option =>
          option.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
      : options;

    // 드롭다운 외부 클릭 감지
    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          dropdownRef.current &&
          !dropdownRef.current.contains(event.target as Node)
        ) {
          setIsOpen(false);
          setSearchTerm('');
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, []);

    // 키보드 네비게이션
    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (disabled) return;

      switch (e.key) {
        case 'Enter':
        case ' ':
          e.preventDefault();
          setIsOpen(!isOpen);
          if (isOpen && searchable) {
            inputRef.current?.focus();
          }
          break;
        case 'Escape':
          setIsOpen(false);
          setSearchTerm('');
          break;
        case 'ArrowDown':
          e.preventDefault();
          if (!isOpen) {
            setIsOpen(true);
          }
          break;
        case 'ArrowUp':
          e.preventDefault();
          if (!isOpen) {
            setIsOpen(true);
          }
          break;
      }
    };

    const handleOptionClick = (option: SelectOption) => {
      if (option.disabled) return;

      if (controlledOnChange) {
        controlledOnChange(option.value, option);
      } else {
        setInternalValue(option.value);
      }
      setIsOpen(false);
      setSearchTerm('');
    };

    const handleToggle = () => {
      if (disabled) return;
      setIsOpen(!isOpen);
      if (!isOpen && searchable) {
        setTimeout(() => inputRef.current?.focus(), 0);
      }
    };

    const selectId = label
      ? `select-${label.toLowerCase().replace(/\s+/g, '-')}`
      : undefined;

    return (
      <div className={`w-full relative ${className}`} ref={ref}>
        {label && (
          <label
            htmlFor={selectId}
            className="block text-sm font-medium text-primary  mb-1"
          >
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}

        <div className="relative" ref={dropdownRef}>
          {/* 선택된 값 표시 영역 */}
          <div
            id={selectId}
            role="combobox"
            aria-expanded={isOpen}
            aria-haspopup="listbox"
            aria-label={label || placeholder}
            tabIndex={disabled ? -1 : 0}
            onClick={handleToggle}
            onKeyDown={handleKeyDown}
            className={`
              w-full px-3 py-2 border rounded-md cursor-pointer
              bg-white  text-primary
              border-gray-300
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
              ${
                error
                  ? 'border-red-500 focus:ring-red-500'
                  : 'hover:border-gray-400 '
              }
              ${disabled ? 'bg-gray-100  cursor-not-allowed opacity-50' : ''}
              transition-colors duration-200
            `}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span
                  className={
                    selectedOption ? 'text-primary ' : 'text-gray-500 '
                  }
                >
                  {selectedOption
                    ? selectedOption.name
                    : placeholder || emptyOptionText}
                </span>
              </div>
              <div className="flex flex-col">
                <svg
                  className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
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
              </div>
            </div>
          </div>

          {/* 드롭다운 옵션 목록 */}
          {isOpen && (
            <div
              className={`
                absolute z-50 w-full mt-1 bg-white
                border border-gray-300 rounded-md shadow-lg
                max-h-${maxHeight} overflow-hidden
                animate-in fade-in-0 zoom-in-95 duration-200
              `}
              style={{ maxHeight: `${maxHeight}px` }}
            >
              {/* 검색 입력 */}
              {searchable && (
                <div className="p-2 border-b border-gray-200 ">
                  <input
                    ref={inputRef}
                    type="text"
                    placeholder="검색..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-gray-300  rounded-md
                             bg-white  text-primary
                             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              )}

              {/* 옵션 목록 */}
              <div
                className="overflow-y-auto"
                style={{ maxHeight: `${maxHeight - (searchable ? 60 : 0)}px` }}
              >
                {filteredOptions.length === 0 ? (
                  <div className="px-3 py-2 text-sm text-gray-500 ">
                    {searchTerm ? '검색 결과가 없습니다' : '옵션이 없습니다'}
                  </div>
                ) : (
                  filteredOptions.map(option => (
                    <div
                      key={option.value}
                      role="option"
                      aria-selected={
                        String(option.value) === String(currentValue)
                      }
                      onClick={() => handleOptionClick(option)}
                      className={`
                        px-3 py-2 cursor-pointer flex items-center justify-between
                        transition-colors duration-150
                        ${
                          String(option.value) === String(currentValue)
                            ? 'bg-purple-600 text-primary'
                            : 'hover:bg-gray-100 text-primary '
                        }
                        ${option.disabled ? 'opacity-50 cursor-not-allowed' : ''}
                      `}
                    >
                      <div className="flex items-center space-x-2">
                        <div>
                          <div className="text-sm font-medium">
                            {option.name}
                          </div>
                          {option.description && (
                            <div className="text-xs opacity-75">
                              {option.description}
                            </div>
                          )}
                        </div>
                      </div>
                      {String(option.value) === String(currentValue) && (
                        <svg
                          className="w-4 h-4 text-primary"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* 에러 메시지 */}
        {error && (
          <p id={`${selectId}-error`} className="mt-1 text-sm text-red-600">
            {error}
          </p>
        )}

        {/* 도움말 텍스트 */}
        {helperText && !error && (
          <p id={`${selectId}-helper`} className="mt-1 text-sm text-gray-500 ">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';

export default Select;
