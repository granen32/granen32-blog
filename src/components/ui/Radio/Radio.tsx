'use client';
import React from 'react';

import { CommonSize } from '@/constant/ui/common';
import { cn } from '@/utils/cn';

export type RadioOption = {
  label: React.ReactNode;
  value: string;
  disabled?: boolean;
  className?: string;
};

export interface RadioProps {
  /** 라디오 옵션 목록 */
  options: RadioOption[];
  /** 변경 콜백: 현재 선택된 값만 배열로 반환(0 또는 1 길이) */
  onChange?: (next: string[]) => void;
  /** CommonSize 기준 크기 */
  size?: CommonSize;
  /** 같은 name으로 그룹핑 (접근성/폼 전송용) */
  name?: string;
  /** 전체 비활성화 */
  disabled?: boolean;
  /** 초기 선택값 (없으면 선택 없음) */
  defaultValue?: string | null;
  /** 레이아웃 방향: 가로(row) / 세로(column) */
  direction?: 'row' | 'column';
  /** 래퍼 클래스 */
  className?: string;
  /** 같은 값을 다시 클릭하면 해제 허용 (기본 false: 일반 라디오 동작) */
  isClearable?: boolean;
}

const SIZE_PRESET: Record<
  CommonSize,
  { outer: string; inner: string; text: string; gap: string }
> = {
  [CommonSize.SMALL]: {
    outer: 'w-4 h-4',
    inner: 'w-2 h-2',
    text: 'text-sm',
    gap: 'gap-2',
  },
  [CommonSize.MEDIUM]: {
    outer: 'w-5 h-5',
    inner: 'w-2.5 h-2.5',
    text: 'text-base',
    gap: 'gap-2.5',
  },
  [CommonSize.LARGE]: {
    outer: 'w-6 h-6',
    inner: 'w-3 h-3',
    text: 'text-lg',
    gap: 'gap-3',
  },
  [CommonSize.XLARGE]: {
    outer: 'w-7 h-7',
    inner: 'w-3.5 h-3.5',
    text: 'text-xl',
    gap: 'gap-3.5',
  },
};

const RING = 'ring-2 ring-blue-400';
const OUTER_BASE = 'rounded-full border transition-colors duration-150';
const OUTER_CHECKED = 'border-blue-500';
const OUTER_UNCHECKED = 'border-gray-300';
const INNER_DOT = 'rounded-full bg-blue-500';
const DISABLED_STYLE = 'opacity-50 cursor-not-allowed';

export function Radio({
  options,
  onChange,
  size = CommonSize.MEDIUM,
  name,
  disabled,
  defaultValue = null,
  className,
  direction = 'column',
  isClearable = false,
}: RadioProps) {
  const [selected, setSelected] = React.useState<string[]>(() =>
    defaultValue ? [defaultValue] : []
  );

  const sizeClass = SIZE_PRESET[size];

  const containerLayout =
    direction === 'row'
      ? 'flex flex-row flex-wrap gap-3'
      : 'flex flex-col space-y-2';

  const toggle = (val: string, isDisabled?: boolean) => {
    if (disabled || isDisabled) return;
    setSelected(prev => {
      const isSame = prev[0] === val;
      const next = isSame && isClearable ? [] : [val];
      onChange?.(next);
      return next;
    });
  };

  return (
    <div role='radiogroup' className={cn(containerLayout, className)}>
      {options.map(opt => {
        const checked = selected[0] === opt.value;
        const isDisabled = disabled || opt.disabled;
        const id = `${name ?? 'radio'}-${String(opt.value)}`;

        return (
          <label
            key={opt.value}
            htmlFor={id}
            className={cn(
              'inline-flex items-center select-none  cursor-pointer',
              sizeClass.gap,
              isDisabled && DISABLED_STYLE,
              opt.className
            )}
          >
            {/* 실제 라디오 (접근성/폼 연동) */}
            <input
              id={id}
              type='radio'
              name={name}
              className='sr-only'
              checked={checked}
              onChange={() => toggle(opt.value, isDisabled)}
              disabled={isDisabled}
              aria-checked={checked}
              aria-disabled={isDisabled}
              value={opt.value}
            />

            {/* 커스텀 라디오 UI */}
            <span
              className={cn(
                'inline-flex items-center justify-center',
                OUTER_BASE,
                sizeClass.outer,
                checked ? OUTER_CHECKED : OUTER_UNCHECKED,
                isDisabled ? '' : 'focus-within:' + RING
              )}
              aria-hidden
            >
              <span
                className={cn(
                  INNER_DOT,
                  checked ? 'opacity-100' : 'opacity-0',
                  sizeClass.inner
                )}
              />
            </span>

            {/* 라벨 텍스트 */}
            <span className={cn('ml-2 text-gray-900', sizeClass.text)}>
              {opt.label}
            </span>
          </label>
        );
      })}
    </div>
  );
}
