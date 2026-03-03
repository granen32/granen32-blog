import React from 'react';

import { Spinner } from '@/components/ui/Spinner';
import { ButtonType } from '@/constant/ui/button';
import { CommonSize } from '@/constant/ui/common';
import { cn } from '@/utils/cn';

export interface ButtonProps {
  size?: CommonSize;
  full?: boolean;
  fullRounded?: boolean;
  type?: ButtonType;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  disabled?: boolean;
  className?: string;
  buttonText?: string;
  children?: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  isLoading?: boolean;
  /** 로딩 시에도 버튼의 기존 너비를 유지 */
  preserveWidthOnLoading?: boolean;
}

export const Button = ({
  size = CommonSize.MEDIUM,
  full,
  type = 'primary',
  fullRounded,
  leftIcon,
  rightIcon,
  disabled,
  className,
  buttonText,
  children,
  onClick,
  isLoading = false,
  preserveWidthOnLoading = true,
  ...props
}: ButtonProps) => {
  // 로딩 시 기존 버튼 너비 유지용 측정
  const btnRef = React.useRef<HTMLButtonElement | null>(null);
  const [fixedWidth, setFixedWidth] = React.useState<number | undefined>(
    undefined
  );

  // 로딩이 아닐 때 현재 버튼 너비를 최신 상태로 저장
  React.useLayoutEffect(() => {
    if (!btnRef.current) return;
    if (!isLoading) {
      setFixedWidth(btnRef.current.offsetWidth);
    }
  }, [isLoading, buttonText, children, size, full, className, type, disabled]);

  // Size-based padding and text classes

  let sizeClasses = '';
  switch (size) {
    case 'SMALL':
      sizeClasses = 'min-h-9 px-4 gap-1 text-sm';
      break;
    case 'XLARGE':
      sizeClasses = 'min-h-14 px-8 gap-3 text-base';
      break;
    case 'LARGE':
      sizeClasses = 'min-h-12 px-7 gap-2 text-base';
      break;
    case 'MEDIUM':
    default:
      sizeClasses = 'min-h-11 px-5 gap-2 text-sm';
      break;
  }

  const baseClasses =
    'inline-flex flex-row items-center justify-center rounded-full border font-semibold tracking-[0.01em] transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(138,90,52,0.3)] focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary';

  let variantClasses = '';
  if (disabled) {
    variantClasses =
      'border-border-primary bg-bg-muted text-tertiary cursor-not-allowed';
  } else {
    switch (type) {
      case 'primary':
      default:
        variantClasses =
          'border-brand bg-brand text-inverse hover:-translate-y-0.5 hover:bg-brand-strong hover:shadow-soft';
        break;
      case 'secondary':
        variantClasses =
          'border-border-strong bg-bg-panel text-primary hover:-translate-y-0.5 hover:border-brand hover:text-brand';
        break;
      case 'black':
        variantClasses =
          'border-[#1f1a17] bg-[#1f1a17] text-[#fffaf2] hover:-translate-y-0.5 hover:bg-[#151210]';
        break;
    }
  }

  const paintIcon = (node: React.ReactNode, colorClass: string) => {
    if (!node) return null;
    if (React.isValidElement(node)) {
      const existing = node.props?.className || '';
      return React.cloneElement(node as React.ReactElement, {
        className: cn(existing, colorClass),
      });
    }
    return node;
  };

  const resolvedIconColorClass = disabled
    ? 'text-tertiary'
    : type === 'secondary'
      ? 'text-primary'
      : 'text-inverse';

  const fullClass = full ? 'w-full' : '';
  const fullRoundedClass = fullRounded ? 'rounded-full' : '';
  const buttonClassName = cn(
    baseClasses,
    sizeClasses,
    fullClass,
    fullRoundedClass,
    variantClasses,
    className
  );

  return (
    <button
      type={'button'}
      disabled={disabled}
      className={buttonClassName}
      onClick={onClick}
      ref={btnRef}
      style={{
        ...(props as { style?: React.CSSProperties })?.style,
        width:
          isLoading && preserveWidthOnLoading && fixedWidth
            ? fixedWidth
            : undefined,
      }}
      {...props}
    >
      {isLoading ? (
        <Spinner size={CommonSize.SMALL} />
      ) : (
        <>
          {leftIcon && (
            <span>{paintIcon(leftIcon, resolvedIconColorClass)}</span>
          )}
          {buttonText ? buttonText : children}
          {rightIcon && (
            <span>{paintIcon(rightIcon, resolvedIconColorClass)}</span>
          )}
        </>
      )}
    </button>
  );
};
