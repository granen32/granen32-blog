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
      sizeClasses = 'h-[32px] px-4 gap-0 text-sm';
      break;
    case 'XLARGE':
      sizeClasses = 'h-[56px] px-8 gap-3 text-lg';
      break;
    case 'LARGE':
      sizeClasses = 'h-[48px] px-7 gap-2 text-lg';
      break;
    case 'MEDIUM':
    default:
      sizeClasses = 'h-[40px] px-5 gap-1 text-base';
      break;
  }

  const baseClasses =
    'rounded-[6px] flex flex-row justify-center items-center cursor-pointer';

  let variantClasses = '';
  if (disabled) {
    variantClasses =
      'bg-[rgba(218,218,218,1)] text-[rgba(125,125,125,1)] cursor-not-allowed';
  } else {
    switch (type) {
      case 'primary':
      default:
        variantClasses = 'text-primary bg-[rgba(102,73,239,1)]';
        break;
      case 'secondary':
        variantClasses =
          'text-black bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.08),0_1px_2px_0_rgba(0,0,0,0.12)]';
        break;
      case 'black':
        variantClasses =
          'bg-[rgba(24,24,27,1)] shadow-[0_0_0_1px_rgba(24,24,27,1),0_1px_2px_0_rgba(0,0,0,0.4),inset_0_0.75px_0_0_rgba(255,255,255,0.2)]';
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
    ? 'text-gray-400'
    : type === 'secondary'
      ? 'text-black'
      : 'text-primary';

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
