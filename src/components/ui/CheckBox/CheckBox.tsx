'use client';
import React from 'react';

import { CommonSize } from '@/constant/ui/common';
import { cn } from '@/utils/cn';

export type CheckOption = {
  label: React.ReactNode;
  value: string;
  disabled?: boolean;
  className?: string;
};

export interface CheckBoxProps {
  /** 표시할 체크박스 옵션 목록 */
  options: CheckOption[];
  /** 변경 콜백: 현재 설정된 결과값을 리턴 */
  onChange?: (next: string[]) => void;

  /** 단일 선택 모드 여부 (기본값: true) */
  isSingle?: boolean;

  /** 크기 (CommonSize 기준) */
  size?: CommonSize;

  /** 동일 name으로 묶고 싶을 때 사용 (접근성/그룹화용) */
  name?: string;

  /** 비활성화 전체 적용 */
  disabled?: boolean;

  /** 래퍼 클래스 */
  className?: string;

  /** 레이아웃 방향: 가로(row) / 세로(column) */
  direction?: 'row' | 'column';
}

const SIZE_PRESET: Record<
  CommonSize,
  { box: string; text: string; gap: string; icon: string }
> = {
  [CommonSize.SMALL]: {
    box: 'w-4 h-4',
    text: 'text-sm',
    gap: 'gap-2',
    icon: 'w-3 h-3',
  },
  [CommonSize.MEDIUM]: {
    box: 'w-5 h-5',
    text: 'text-base',
    gap: 'gap-2.5',
    icon: 'w-3.5 h-3.5',
  },
  [CommonSize.LARGE]: {
    box: 'w-6 h-6',
    text: 'text-lg',
    gap: 'gap-3',
    icon: 'w-4 h-4',
  },
  [CommonSize.XLARGE]: {
    box: 'w-7 h-7',
    text: 'text-xl',
    gap: 'gap-3.5',
    icon: 'w-5 h-5',
  },
};

const CHECKED_BG = 'bg-blue-500 border-blue-500';
const UNCHECKED_BG = 'bg-white border-gray-300';
const DISABLED_STYLE = 'opacity-50 cursor-not-allowed';

export function CheckBox({
  options,
  onChange,
  isSingle = false,
  size = CommonSize.MEDIUM,
  name,
  disabled,
  className,
  direction = 'column',
}: CheckBoxProps) {
  const [selected, setSelected] = React.useState<string[]>([]);
  const sizeClass = SIZE_PRESET[size];

  const containerLayout =
    direction === 'row'
      ? 'flex flex-row flex-wrap gap-3'
      : 'flex flex-col space-y-2';

  const toggle = (val: string, disabled?: boolean) => {
    if (disabled) return;
    setSelected(prev => {
      console.log(val);
      const exists = prev.includes(val);
      let next: string[] = [];
      if (isSingle) {
        next = exists ? [] : [val];
      } else {
        next = exists ? prev.filter(v => v !== val) : [...prev, val];
      }
      onChange?.(next);
      return next;
    });
  };

  return (
    <div className={cn(containerLayout, className)}>
      {options.map(opt => {
        const checked = selected?.includes(opt.value);
        const isDisabled = disabled || opt.disabled;

        return (
          <label
            key={opt.value}
            className={cn(
              'inline-flex items-center select-none  cursor-pointer',
              sizeClass.gap,
              isDisabled && DISABLED_STYLE,
              opt.className
            )}
          >
            {/* 실제 체크박스 (접근성/폼 연동) */}
            <input
              type="checkbox"
              name={name}
              className="sr-only"
              checked={checked}
              onClick={() => toggle(opt.value, isDisabled)}
              disabled={isDisabled}
              aria-checked={checked}
              aria-disabled={isDisabled}
            />

            {/* 커스텀 체크 UI */}
            <span
              className={cn(
                'inline-flex items-center justify-center rounded border transition-colors duration-150',
                sizeClass.box,
                checked ? CHECKED_BG : UNCHECKED_BG,
                isDisabled
                  ? ''
                  : 'hover:border-blue-500 focus-within:ring-2 focus-within:ring-blue-400'
              )}
              aria-hidden
            >
              {/* 체크 아이콘 */}
              <svg
                className={cn(
                  'pointer-events-none',
                  sizeClass.icon,
                  checked ? 'opacity-100' : 'opacity-0'
                )}
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M16.704 5.291a1 1 0 010 1.418l-7.25 7.25a1 1 0 01-1.414 0l-3.25-3.25a1 1 0 111.414-1.414l2.543 2.543 6.543-6.543a1 1 0 011.414 0z"
                  fill="white"
                />
              </svg>
            </span>

            {/* 라벨 텍스트 */}
            <span className={cn('ml-2 text-primary', sizeClass.text)}>
              {opt.label}
            </span>
          </label>
        );
      })}
    </div>
  );
}
