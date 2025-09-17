'use client';

import { forwardRef, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

import { TooltipContentProps, TooltipProps } from './types';

import { cn } from '@/utils/cn';

const TooltipContent = forwardRef<HTMLDivElement, TooltipContentProps>(
  (
    { content, placement = 'top', className, arrow = true, offset = 8 },
    _ref
  ) => {
    const getPositionClasses = () => {
      switch (placement) {
        case 'top':
          return 'bottom-full left-1/2 transform -translate-x-1/2 mb-2';
        case 'bottom':
          return 'top-full left-1/2 transform -translate-x-1/2 mt-2';
        case 'left':
          return 'right-full top-1/2 transform -translate-y-1/2 mr-2';
        case 'right':
          return 'left-full top-1/2 transform -translate-y-1/2 ml-2';
        default:
          return 'bottom-full left-1/2 transform -translate-x-1/2 mb-2';
      }
    };

    const getArrowClasses = () => {
      if (!arrow) return '';

      switch (placement) {
        case 'top':
          return 'after:content-[""] after:absolute after:top-full after:left-1/2 after:transform after:-translate-x-1/2 after:border-l-transparent after:border-r-transparent after:border-b-transparent after:border-t-gray-900 after:border-4';
        case 'bottom':
          return 'after:content-[""] after:absolute after:bottom-full after:left-1/2 after:transform after:-translate-x-1/2 after:border-l-transparent after:border-r-transparent after:border-t-transparent after:border-b-gray-900 after:border-4';
        case 'left':
          return 'after:content-[""] after:absolute after:left-full after:top-1/2 after:transform after:-translate-y-1/2 after:border-t-transparent after:border-b-transparent after:border-r-transparent after:border-l-gray-900 after:border-4';
        case 'right':
          return 'after:content-[""] after:absolute after:right-full after:top-1/2 after:transform after:-translate-y-1/2 after:border-t-transparent after:border-b-transparent after:border-l-transparent after:border-r-gray-900 after:border-4';
        default:
          return '';
      }
    };

    return (
      <div
        ref={_ref}
        className={cn(
          'absolute z-50 px-3 py-2 text-sm text-white bg-gray-900 rounded-md shadow-lg',
          'animate-in fade-in-0 zoom-in-95 duration-200',
          getPositionClasses(),
          getArrowClasses(),
          className
        )}
        style={{ margin: `${offset}px` }}
      >
        {content}
      </div>
    );
  }
);

TooltipContent.displayName = 'TooltipContent';

const Tooltip = forwardRef<HTMLDivElement, TooltipProps>(
  (
    {
      children,
      content,
      placement = 'top',
      trigger = 'hover',
      disabled = false,
      delay = 0,
      className,
      contentClassName,
      arrow = true,
      offset = 8,
      ...props
    },
    _ref
  ) => {
    const [isVisible, setIsVisible] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const triggerRef = useRef<HTMLDivElement>(null);
    const tooltipRef = useRef<HTMLDivElement>(null);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const showTooltip = () => {
      if (disabled) return;

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        if (triggerRef.current) {
          const rect = triggerRef.current.getBoundingClientRect();
          setPosition({
            x: rect.left + window.scrollX,
            y: rect.top + window.scrollY,
          });
        }
        setIsVisible(true);
      }, delay);
    };

    const hideTooltip = () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      if (trigger === 'hover') {
        showTooltip();
      }
    };

    const handleMouseLeave = () => {
      if (trigger === 'hover') {
        hideTooltip();
      }
    };

    const handleClick = () => {
      if (trigger === 'click') {
        if (isVisible) {
          hideTooltip();
        } else {
          showTooltip();
        }
      }
    };

    const handleFocus = () => {
      if (trigger === 'focus') {
        showTooltip();
      }
    };

    const handleBlur = () => {
      if (trigger === 'focus') {
        hideTooltip();
      }
    };

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          trigger === 'click' &&
          isVisible &&
          triggerRef.current &&
          !triggerRef.current.contains(event.target as Node) &&
          tooltipRef.current &&
          !tooltipRef.current.contains(event.target as Node)
        ) {
          hideTooltip();
        }
      };

      if (isVisible) {
        document.addEventListener('mousedown', handleClickOutside);
      }

      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }, [isVisible, trigger]);

    useEffect(() => {
      return () => {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
        }
      };
    }, []);

    const triggerProps = {
      onMouseEnter: handleMouseEnter,
      onMouseLeave: handleMouseLeave,
      onClick: handleClick,
      onFocus: handleFocus,
      onBlur: handleBlur,
    };

    return (
      <>
        <div
          ref={triggerRef}
          className={cn('inline-block', className)}
          {...triggerProps}
          {...props}
        >
          {children}
        </div>
        {isVisible &&
          createPortal(
            <TooltipContent
              ref={tooltipRef}
              content={content}
              placement={placement}
              className={contentClassName}
              arrow={arrow}
              offset={offset}
              style={{
                position: 'absolute',
                left: position.x,
                top: position.y,
              }}
            />,
            document.body
          )}
      </>
    );
  }
);

Tooltip.displayName = 'Tooltip';

export default Tooltip;
