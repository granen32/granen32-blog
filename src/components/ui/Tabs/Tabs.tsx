'use client';
import React, { forwardRef, useCallback, useImperativeHandle } from 'react';

import { cn } from '@/utils/cn';

export type StepItem = {
  /** 고유 key (id) */
  key: string;
  /** 라벨 */
  label: React.ReactNode;
  /** 비활성화 여부 (tab 모드에서만 의미) */
  disabled?: boolean;
};

export type StepMode = 'step' | 'tab';

export type TabsHandle = {
  /** 현재 key 반환 */
  current: () => string | undefined;
  /** 현재 인덱스 반환 */
  index: () => number;
  /** 다음 스텝으로 이동 (step 모드일 때 유효) */
  next: () => void;
  /** 이전 스텝으로 이동 (step 모드일 때 유효) */
  prev: () => void;
  /** 임의 key로 이동 (탭/스텝 공통) */
  set: (key: string) => void;
  /** 첫 스텝으로 초기화 */
  reset: () => void;
  /** 총 스텝 수 */
  length: () => number;
};

export interface TabsProps {
  /** 스텝 전체 목록 (표시 순서대로) */
  steps: StepItem[];
  /** 초기 선택 key (미지정 시 첫 스텝) */
  defaultKey?: string;
  /** 변경 콜백 (내부 상태 변경 후 호출) */
  onChange?: (nextKey: string) => void;
  /** 렌더링 모드: 순차 진행(step) / 일반 탭(tab) */
  mode?: StepMode;
  /** step 모드에서 미래 스텝으로 점프 허용 여부 (기본: false) */
  allowFutureNavigation?: boolean;
  /** 외부 클래스 */
  className?: string;
}

const CheckIcon = () => (
  <svg viewBox='0 0 20 20' fill='none' aria-hidden focusable={false}>
    <path
      d='M16.704 5.291a1 1 0 010 1.418l-7.25 7.25a1 1 0 01-1.414 0l-3.25-3.25a1 1 0 111.414-1.414l2.543 2.543 6.543-6.543a1 1 0 011.414 0z'
      fill='currentColor'
    />
  </svg>
);

export const Tabs = forwardRef<TabsHandle, TabsProps>(function Tabs(
  {
    steps,
    defaultKey,
    onChange,
    mode = 'step',
    allowFutureNavigation = false,
    className,
  }: TabsProps,
  ref
) {
  const initialKey = defaultKey ?? steps[0]?.key;
  const [currentKey, setCurrentKey] = React.useState<string | undefined>(
    initialKey
  );

  const currentIndex = Math.max(
    0,
    steps.findIndex(s => s.key === currentKey)
  );

  const goToIndex = useCallback(
    (nextIndex: number) => {
      if (steps.length === 0) return;
      if (nextIndex < 0) nextIndex = 0;
      if (nextIndex > steps.length - 1) nextIndex = steps.length - 1;

      const target = steps[nextIndex];
      if (!target) return;

      if (mode === 'step' && !allowFutureNavigation && nextIndex > currentIndex)
        return;
      if (mode === 'tab' && target.disabled) return;

      setCurrentKey(target.key);
      onChange?.(target.key);
    },
    [steps, mode, allowFutureNavigation, currentIndex, onChange]
  );

  const goToKey = useCallback(
    (key: string) => {
      const idx = steps.findIndex(s => s.key === key);
      if (idx === -1) return;
      goToIndex(idx);
    },
    [steps, goToIndex]
  );

  useImperativeHandle(
    ref,
    (): TabsHandle => ({
      current: () => currentKey,
      index: () => currentIndex,
      next: () => {
        if (mode === 'step') goToIndex(currentIndex + 1);
      },
      prev: () => {
        if (mode === 'step') goToIndex(currentIndex - 1);
      },
      set: (key: string) => goToKey(key),
      reset: () => goToIndex(0),
      length: () => steps.length,
    }),
    [currentKey, currentIndex, mode, steps.length, goToIndex, goToKey]
  );

  // 키보드 이동: 좌우 화살표
  const onKeyDown: React.KeyboardEventHandler<HTMLDivElement> = e => {
    if (steps.length === 0) return;
    const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!dir) return;

    e.preventDefault();
    const nextIndex = currentIndex + dir;

    goToIndex(nextIndex);
  };

  return (
    <div
      className={cn('w-full', className)}
      role={mode === 'tab' ? 'tablist' : 'group'}
      aria-label={mode === 'tab' ? 'Tabs' : 'Step Progress'}
      onKeyDown={onKeyDown}
    >
      <ol className='flex flex-wrap items-center gap-2 rounded-full border border-border-primary bg-bg-panel/90 p-1.5 shadow-soft'>
        {steps.map((step, idx) => {
          const isCurrent = step.key === currentKey;
          const isPast = idx < currentIndex;

          // 클릭 가능 조건
          const clickable =
            mode === 'tab'
              ? !step.disabled
              : allowFutureNavigation
                ? true
                : idx <= currentIndex;

          const baseBtn =
            'inline-flex items-center justify-center rounded-full px-3 py-1.5 transition-colors min-w-[120px]';

          const pillClass = cn(
            baseBtn,
            isCurrent
              ? 'bg-primary text-inverse shadow-soft'
              : 'text-secondary hover:text-primary',
            !clickable && 'cursor-not-allowed opacity-50'
          );

          const numberBadgeClass = cn(
            'mr-2 inline-flex items-center justify-center rounded-full',
            'w-5 h-5 text-xs font-medium',
            isCurrent
              ? 'bg-bg-panel text-primary'
              : 'bg-bg-muted text-secondary'
          );

          const handleClick = () => {
            if (!clickable) return;
            goToIndex(idx);
          };

          // 접근성 role/attr (tab 모드)
          const tabRoleProps =
            mode === 'tab'
              ? {
                  role: 'tab',
                  'aria-selected': isCurrent,
                  tabIndex: isCurrent ? 0 : -1,
                }
              : {};

          return (
            <li key={step.key} className='flex items-center'>
              <button
                type='button'
                className={pillClass}
                onClick={handleClick}
                {...tabRoleProps}
              >
                {mode === 'step' ? (
                  <>
                    {/* 왼쪽 배지: 과거=체크, 현재=번호(검정 배경 알약 내부 하얀 원), 미래=번호 */}
                    {isPast ? (
                      <span className={numberBadgeClass} aria-label='완료됨'>
                        <CheckIcon />
                      </span>
                    ) : (
                      <span className={numberBadgeClass} aria-hidden>
                        {idx + 1}
                      </span>
                    )}
                    <span className='text-sm font-medium'>{step.label}</span>
                  </>
                ) : (
                  <span className='text-sm font-medium'>{step.label}</span>
                )}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
});
