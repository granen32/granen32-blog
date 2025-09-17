'use client';

import { useState } from 'react';

import { Button } from '@/components/ui/Button';
import {
  DatePicker,
  DateRange,
  DateRangePicker,
} from '@/components/ui/DatePicker';
import { Container, FlexLayout, Section } from '@/components/ui/Layout';
import { CommonSize } from '@/constant/ui/common';

const DatePickerDemo = () => {
  const [singleDate, setSingleDate] = useState<Date | null>(null);
  const [dateRange, setDateRange] = useState<DateRange>({
    startDate: null,
    endDate: null,
  });
  const [currentSize, setCurrentSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [currentVariant, setCurrentVariant] = useState<
    'default' | 'outlined' | 'filled'
  >('default');
  const [currentFormat, setCurrentFormat] = useState<
    'YYYY-MM-DD' | 'MM/DD/YYYY' | 'DD/MM/YYYY' | 'YYYY/MM/DD'
  >('YYYY-MM-DD');

  const handleSingleDateChange = (date: Date | null) => {
    setSingleDate(date);
    console.log('선택된 날짜:', date);
  };

  const handleDateRangeChange = (range: DateRange) => {
    setDateRange(range);
    console.log('선택된 날짜 범위:', range);
  };

  const handleClearSingleDate = () => {
    setSingleDate(null);
  };

  const handleClearDateRange = () => {
    setDateRange({ startDate: null, endDate: null });
  };

  const handleSetToday = () => {
    setSingleDate(new Date());
  };

  const handleSetThisWeek = () => {
    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay());
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);

    setDateRange({
      startDate: startOfWeek,
      endDate: endOfWeek,
    });
  };

  const handleSetThisMonth = () => {
    const today = new Date();
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);

    setDateRange({
      startDate: startOfMonth,
      endDate: endOfMonth,
    });
  };

  const formatDate = (date: Date | null) => {
    if (!date) return '선택되지 않음';
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long',
    });
  };

  const formatDateRange = (range: DateRange) => {
    if (!range.startDate && !range.endDate) return '선택되지 않음';
    if (!range.startDate) return `~ ${formatDate(range.endDate)}`;
    if (!range.endDate) return `${formatDate(range.startDate)} ~`;
    return `${formatDate(range.startDate)} ~ ${formatDate(range.endDate)}`;
  };

  return (
    <Container maxWidth='full' padding={6}>
      <Section variant='default' padding={6}>
        <FlexLayout direction='column' gap={6}>
          {/* 헤더 */}
          <FlexLayout direction='column' gap={4}>
            <h1 className='text-3xl font-bold text-gray-900'>
              DatePicker 컴포넌트 데모
            </h1>
            <p className='text-gray-600'>
              단일 날짜 선택과 날짜 범위 선택 기능을 가진 DatePicker 컴포넌트를
              확인해보세요.
            </p>
          </FlexLayout>

          {/* 컨트롤 패널 */}
          <Section variant='card' padding={4}>
            <FlexLayout direction='column' gap={4}>
              <h2 className='text-xl font-semibold text-gray-900'>
                컨트롤 패널
              </h2>

              <FlexLayout gap={4} wrap='wrap'>
                <div className='flex flex-col gap-2'>
                  <label className='text-sm font-medium text-gray-700'>
                    크기
                  </label>
                  <select
                    value={currentSize}
                    onChange={e =>
                      setCurrentSize(e.target.value as 'sm' | 'md' | 'lg')
                    }
                    className='px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                  >
                    <option value='sm'>작음</option>
                    <option value='md'>보통</option>
                    <option value='lg'>큼</option>
                  </select>
                </div>

                <div className='flex flex-col gap-2'>
                  <label className='text-sm font-medium text-gray-700'>
                    스타일 변형
                  </label>
                  <select
                    value={currentVariant}
                    onChange={e =>
                      setCurrentVariant(
                        e.target.value as 'default' | 'outlined' | 'filled'
                      )
                    }
                    className='px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                  >
                    <option value='default'>기본</option>
                    <option value='outlined'>테두리</option>
                    <option value='filled'>채워진</option>
                  </select>
                </div>

                <div className='flex flex-col gap-2'>
                  <label className='text-sm font-medium text-gray-700'>
                    날짜 포맷
                  </label>
                  <select
                    value={currentFormat}
                    onChange={e =>
                      setCurrentFormat(
                        e.target.value as
                          | 'YYYY-MM-DD'
                          | 'MM/DD/YYYY'
                          | 'DD/MM/YYYY'
                          | 'YYYY/MM/DD'
                      )
                    }
                    className='px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                  >
                    <option value='YYYY-MM-DD'>YYYY-MM-DD</option>
                    <option value='MM/DD/YYYY'>MM/DD/YYYY</option>
                    <option value='DD/MM/YYYY'>DD/MM/YYYY</option>
                    <option value='YYYY/MM/DD'>YYYY/MM/DD</option>
                  </select>
                </div>
              </FlexLayout>
            </FlexLayout>
          </Section>

          {/* 단일 날짜 선택 */}
          <Section variant='card' padding={4}>
            <FlexLayout direction='column' gap={4}>
              <h2 className='text-xl font-semibold text-gray-900'>
                단일 날짜 선택
              </h2>

              <FlexLayout direction='column' gap={4}>
                <DatePicker
                  value={singleDate}
                  onChange={handleSingleDateChange}
                  placeholder='날짜를 선택하세요'
                  label='날짜 선택'
                  size={currentSize}
                  variant={currentVariant}
                  format={currentFormat}
                  helperText='달력을 클릭하거나 직접 입력할 수 있습니다'
                />

                <div className='p-3 bg-blue-50 rounded-md'>
                  <p className='text-sm text-blue-800'>
                    <strong>선택된 날짜:</strong> {formatDate(singleDate)}
                  </p>
                </div>

                <FlexLayout gap={2} wrap='wrap'>
                  <Button
                    type='secondary'
                    size={CommonSize.SMALL}
                    onClick={handleSetToday}
                  >
                    오늘로 설정
                  </Button>
                  <Button
                    type='secondary'
                    size={CommonSize.SMALL}
                    onClick={handleClearSingleDate}
                    disabled={!singleDate}
                  >
                    선택 해제
                  </Button>
                </FlexLayout>
              </FlexLayout>
            </FlexLayout>
          </Section>

          {/* 날짜 범위 선택 */}
          <Section variant='card' padding={4}>
            <FlexLayout direction='column' gap={4}>
              <h2 className='text-xl font-semibold text-gray-900'>
                날짜 범위 선택
              </h2>

              <FlexLayout direction='column' gap={4}>
                <DateRangePicker
                  value={dateRange}
                  onChange={handleDateRangeChange}
                  startPlaceholder='시작 날짜'
                  endPlaceholder='종료 날짜'
                  label='날짜 범위 선택'
                  size={currentSize}
                  variant={currentVariant}
                  format={currentFormat}
                  helperText='시작 날짜와 종료 날짜를 모두 선택하세요'
                />

                <div className='p-3 bg-green-50 rounded-md'>
                  <p className='text-sm text-green-800'>
                    <strong>선택된 날짜 범위:</strong>{' '}
                    {formatDateRange(dateRange)}
                  </p>
                </div>

                <FlexLayout gap={2} wrap='wrap'>
                  <Button
                    type='secondary'
                    size={CommonSize.SMALL}
                    onClick={handleSetThisWeek}
                  >
                    이번 주
                  </Button>
                  <Button
                    type='secondary'
                    size={CommonSize.SMALL}
                    onClick={handleSetThisMonth}
                  >
                    이번 달
                  </Button>
                  <Button
                    type='secondary'
                    size={CommonSize.SMALL}
                    onClick={handleClearDateRange}
                    disabled={!dateRange.startDate && !dateRange.endDate}
                  >
                    선택 해제
                  </Button>
                </FlexLayout>
              </FlexLayout>
            </FlexLayout>
          </Section>

          {/* 다양한 상태 예시 */}
          <Section variant='card' padding={4}>
            <FlexLayout direction='column' gap={4}>
              <h2 className='text-xl font-semibold text-gray-900'>
                다양한 상태 예시
              </h2>

              <FlexLayout direction='column' gap={6}>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                  <DatePicker
                    placeholder='에러 상태'
                    label='에러 상태'
                    error={true}
                    errorMessage='올바른 날짜를 입력해주세요'
                    size={currentSize}
                    variant={currentVariant}
                  />

                  <DatePicker
                    placeholder='비활성화 상태'
                    label='비활성화 상태'
                    disabled={true}
                    value={new Date()}
                    size={currentSize}
                    variant={currentVariant}
                  />
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                  <DatePicker
                    placeholder='필수 입력'
                    label='필수 입력'
                    required={true}
                    size={currentSize}
                    variant={currentVariant}
                  />

                  <DatePicker
                    placeholder='읽기 전용'
                    label='읽기 전용'
                    readOnly={true}
                    value={new Date()}
                    size={currentSize}
                    variant={currentVariant}
                  />
                </div>
              </FlexLayout>
            </FlexLayout>
          </Section>

          {/* 기능 설명 */}
          <Section variant='card' padding={4}>
            <FlexLayout direction='column' gap={4}>
              <h2 className='text-xl font-semibold text-gray-900'>주요 기능</h2>

              <FlexLayout direction='column' gap={3}>
                <div className='flex items-start gap-3'>
                  <div className='w-2 h-2 bg-blue-500 rounded-full mt-2'></div>
                  <div>
                    <h3 className='font-medium text-gray-900'>
                      단일 날짜 선택
                    </h3>
                    <p className='text-sm text-gray-600'>
                      달력에서 날짜를 클릭하거나 직접 입력하여 날짜를 선택할 수
                      있습니다.
                    </p>
                  </div>
                </div>

                <div className='flex items-start gap-3'>
                  <div className='w-2 h-2 bg-blue-500 rounded-full mt-2'></div>
                  <div>
                    <h3 className='font-medium text-gray-900'>
                      날짜 범위 선택
                    </h3>
                    <p className='text-sm text-gray-600'>
                      시작 날짜와 종료 날짜를 선택하여 날짜 범위를 지정할 수
                      있습니다.
                    </p>
                  </div>
                </div>

                <div className='flex items-start gap-3'>
                  <div className='w-2 h-2 bg-blue-500 rounded-full mt-2'></div>
                  <div>
                    <h3 className='font-medium text-gray-900'>
                      다양한 날짜 포맷
                    </h3>
                    <p className='text-sm text-gray-600'>
                      YYYY-MM-DD, MM/DD/YYYY, DD/MM/YYYY, YYYY/MM/DD 등 다양한
                      포맷을 지원합니다.
                    </p>
                  </div>
                </div>

                <div className='flex items-start gap-3'>
                  <div className='w-2 h-2 bg-blue-500 rounded-full mt-2'></div>
                  <div>
                    <h3 className='font-medium text-gray-900'>날짜 제한</h3>
                    <p className='text-sm text-gray-600'>
                      최소 날짜와 최대 날짜를 설정하여 선택 가능한 날짜 범위를
                      제한할 수 있습니다.
                    </p>
                  </div>
                </div>

                <div className='flex items-start gap-3'>
                  <div className='w-2 h-2 bg-blue-500 rounded-full mt-2'></div>
                  <div>
                    <h3 className='font-medium text-gray-900'>접근성 지원</h3>
                    <p className='text-sm text-gray-600'>
                      키보드 네비게이션과 스크린 리더 지원으로 접근성을
                      고려했습니다.
                    </p>
                  </div>
                </div>

                <div className='flex items-start gap-3'>
                  <div className='w-2 h-2 bg-blue-500 rounded-full mt-2'></div>
                  <div>
                    <h3 className='font-medium text-gray-900'>반응형 디자인</h3>
                    <p className='text-sm text-gray-600'>
                      기존 레이아웃 컴포넌트(Container, Section)를 활용하여
                      반응형으로 구현되었습니다.
                    </p>
                  </div>
                </div>
              </FlexLayout>
            </FlexLayout>
          </Section>
        </FlexLayout>
      </Section>
    </Container>
  );
};

export default DatePickerDemo;
