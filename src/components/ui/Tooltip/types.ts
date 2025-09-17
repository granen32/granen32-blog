import { ReactNode } from 'react';

export interface TooltipProps {
  children: ReactNode;
  content: ReactNode;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  trigger?: 'hover' | 'click' | 'focus';
  disabled?: boolean;
  delay?: number;
  className?: string;
  contentClassName?: string;
  arrow?: boolean;
  offset?: number;
}

export interface TooltipContentProps {
  content: ReactNode;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  className?: string | undefined;
  arrow?: boolean;
  offset?: number;
  style?: React.CSSProperties;
}
