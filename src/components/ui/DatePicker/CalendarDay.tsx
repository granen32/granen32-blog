'use client';

import { CalendarDayProps } from './types';

import { cn } from '@/utils/cn';

const CalendarDay = ({
  date,
  onDateChange,
  minDate,
  maxDate,
  isCurrentMonth,
  isToday,
  isSelected,
  className,
}: CalendarDayProps) => {
  const isDisabled = () => {
    if (minDate && date < minDate) return true;
    if (maxDate && date > maxDate) return true;
    return false;
  };

  const handleClick = () => {
    if (isDisabled()) return;
    onDateChange?.(date);
  };

  const baseClasses =
    'w-10 h-10 flex items-center justify-center text-sm rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500';

  const getStateClasses = () => {
    if (isDisabled()) {
      return 'text-gray-300 cursor-not-allowed';
    }

    if (isSelected) {
      return 'bg-blue-600 text-white hover:bg-blue-700';
    }

    if (isToday) {
      return 'bg-blue-100 text-blue-700 hover:bg-blue-200';
    }

    if (!isCurrentMonth) {
      return 'text-gray-400 hover:bg-gray-100';
    }

    return 'text-gray-700 hover:bg-gray-100';
  };

  const dayClasses = cn(baseClasses, getStateClasses(), className);

  return (
    <button
      type='button'
      onClick={handleClick}
      disabled={isDisabled()}
      className={dayClasses}
      aria-label={`${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`}
    >
      {date.getDate()}
    </button>
  );
};

export default CalendarDay;
