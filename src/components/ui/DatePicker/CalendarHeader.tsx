'use client';

import { CalendarHeaderProps } from './types';

import { cn } from '@/utils/cn';

const CalendarHeader = ({
  currentMonth,
  onMonthChange,
  onPreviousMonth,
  onNextMonth,
  className,
}: CalendarHeaderProps) => {
  const monthNames = [
    '1월',
    '2월',
    '3월',
    '4월',
    '5월',
    '6월',
    '7월',
    '8월',
    '9월',
    '10월',
    '11월',
    '12월',
  ];

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const handlePreviousMonth = () => {
    const newMonth = new Date(year, month - 1);
    onMonthChange(newMonth);
    onPreviousMonth();
  };

  const handleNextMonth = () => {
    const newMonth = new Date(year, month + 1);
    onMonthChange(newMonth);
    onNextMonth();
  };

  return (
    <div className={cn('flex items-center justify-between', className)}>
      <button
        type='button'
        onClick={handlePreviousMonth}
        className='p-2 hover:bg-gray-100 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500'
        aria-label='이전 달'
      >
        <svg
          className='w-5 h-5 text-gray-600'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M15 19l-7-7 7-7'
          />
        </svg>
      </button>

      <div className='flex items-center space-x-2'>
        <h3 className='text-lg font-semibold text-gray-900'>
          {year}년 {monthNames[month]}
        </h3>
      </div>

      <button
        type='button'
        onClick={handleNextMonth}
        className='p-2 hover:bg-gray-100 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500'
        aria-label='다음 달'
      >
        <svg
          className='w-5 h-5 text-gray-600'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M9 5l7 7-7 7'
          />
        </svg>
      </button>
    </div>
  );
};

export default CalendarHeader;
