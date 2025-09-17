'use client';

import { useState } from 'react';

import CalendarDay from './CalendarDay';
import CalendarHeader from './CalendarHeader';
import { CalendarProps } from './types';

import { cn } from '@/utils/cn';

const Calendar = ({
  selectedDate,
  onDateChange,
  minDate,
  maxDate,
  currentMonth = new Date(),
  onMonthChange,
  className,
}: CalendarProps) => {
  const [currentMonthState, setCurrentMonthState] = useState(currentMonth);

  const handleMonthChange = (month: Date) => {
    setCurrentMonthState(month);
    onMonthChange?.(month);
  };

  const handlePreviousMonth = () => {
    const newMonth = new Date(currentMonthState);
    newMonth.setMonth(newMonth.getMonth() - 1);
    handleMonthChange(newMonth);
  };

  const handleNextMonth = () => {
    const newMonth = new Date(currentMonthState);
    newMonth.setMonth(newMonth.getMonth() + 1);
    handleMonthChange(newMonth);
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];

    // 이전 달의 마지막 날들
    const prevMonth = new Date(year, month - 1, 0);
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      days.push(new Date(year, month - 1, prevMonth.getDate() - i));
    }

    // 현재 달의 날들
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }

    // 다음 달의 첫 날들 (42개 셀을 채우기 위해)
    const remainingDays = 42 - days.length;
    for (let day = 1; day <= remainingDays; day++) {
      days.push(new Date(year, month + 1, day));
    }

    return days;
  };

  const isDateInRange = (date: Date) => {
    if (minDate && date < minDate) return false;
    if (maxDate && date > maxDate) return false;
    return true;
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const isSelected = (date: Date) => {
    if (!selectedDate) return false;
    return (
      date.getDate() === selectedDate.getDate() &&
      date.getMonth() === selectedDate.getMonth() &&
      date.getFullYear() === selectedDate.getFullYear()
    );
  };

  const isCurrentMonth = (date: Date) => {
    return date.getMonth() === currentMonthState.getMonth();
  };

  const handleDateClick = (date: Date) => {
    if (!isDateInRange(date)) return;
    onDateChange?.(date);
  };

  const days = getDaysInMonth(currentMonthState);
  const weekDays = ['일', '월', '화', '수', '목', '금', '토'];

  return (
    <div className={cn('w-80 p-4', className)}>
      <CalendarHeader
        currentMonth={currentMonthState}
        onMonthChange={handleMonthChange}
        onPreviousMonth={handlePreviousMonth}
        onNextMonth={handleNextMonth}
      />

      <div className='mt-4'>
        {/* 요일 헤더 */}
        <div className='grid grid-cols-7 gap-1 mb-2'>
          {weekDays.map(day => (
            <div
              key={day}
              className='text-center text-sm font-medium text-gray-500 py-2'
            >
              {day}
            </div>
          ))}
        </div>

        {/* 날짜 그리드 */}
        <div className='grid grid-cols-7 gap-1'>
          {days.map((date, index) => (
            <CalendarDay
              key={index}
              date={date}
              selectedDate={selectedDate || null}
              onDateChange={handleDateClick}
              minDate={minDate}
              maxDate={maxDate}
              isCurrentMonth={isCurrentMonth(date)}
              isToday={isToday(date)}
              isSelected={isSelected(date)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Calendar;
