'use client';

import { SectionProps } from '@/types/layout/types';
import { cn } from '@/utils/cn';

const Section = ({
  children,
  variant = 'default',
  size = 'md',
  rounded = true,
  shadow = 'md',
  gap,
  padding,
  margin,
  className,
}: SectionProps) => {
  const getVariantClasses = (variant: string) => {
    const variantMap = {
      default: 'border border-border-primary bg-bg-panel',
      card: 'border border-border-primary bg-bg-secondary',
      elevated: 'border border-border-primary bg-bg-panel',
      outlined: 'border border-border-secondary bg-transparent',
      filled: 'border border-border-primary bg-bg-tertiary',
    };
    return variantMap[variant as keyof typeof variantMap] || variantMap.default;
  };

  const getSizeClasses = (size: string) => {
    const sizeMap = {
      sm: 'p-3',
      md: 'p-4',
      lg: 'p-6',
      xl: 'p-8',
    };
    return sizeMap[size as keyof typeof sizeMap] || sizeMap.md;
  };

  const getShadowClasses = (shadow: string) => {
    const shadowMap = {
      none: '',
      sm: 'shadow-sm',
      md: 'shadow-soft',
      lg: 'shadow-lift',
      xl: 'shadow-lift',
    };
    return shadowMap[shadow as keyof typeof shadowMap] || shadowMap.md;
  };

  const getRoundedClasses = (rounded: boolean) => {
    return rounded ? 'rounded-3xl' : '';
  };

  const getGapStyle = () => {
    if (gap !== undefined) {
      if (typeof gap === 'number') {
        return { gap: `${gap * 0.25}rem` };
      }
      return { gap };
    }
    return {};
  };

  const getPaddingStyle = () => {
    if (padding !== undefined) {
      if (typeof padding === 'number') {
        return { padding: `${padding * 0.25}rem` };
      }
      return { padding };
    }
    return {};
  };

  const getMarginStyle = () => {
    if (margin !== undefined) {
      if (typeof margin === 'number') {
        return { margin: `${margin * 0.25}rem` };
      }
      return { margin };
    }
    return {};
  };

  const baseClasses = 'block backdrop-blur-[2px]';
  const variantClasses = getVariantClasses(variant);
  const sizeClasses = padding === undefined ? getSizeClasses(size) : '';
  const shadowClasses = getShadowClasses(shadow);
  const roundedClasses = getRoundedClasses(rounded);

  const sectionClasses = cn(
    baseClasses,
    variantClasses,
    sizeClasses,
    shadowClasses,
    roundedClasses,
    className
  );

  const inlineStyles = {
    ...getGapStyle(),
    ...getPaddingStyle(),
    ...getMarginStyle(),
  };

  return (
    <section className={sectionClasses} style={inlineStyles}>
      {children}
    </section>
  );
};

export default Section;
