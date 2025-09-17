'use client';

import { useState } from 'react';

import { Pagination } from '@/components/ui/Pagination';
import { CommonSize } from '@/constant/ui/common';

export const PaginationDemo = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(20);
  const [pageSize, setPageSize] = useState(5);
  const [showPrevNext, setShowPrevNext] = useState(true);
  const [showFirstLast, setShowFirstLast] = useState(true);
  const [showPageNumbers, setShowPageNumbers] = useState(true);
  const [buttonSize, setButtonSize] = useState<CommonSize>(CommonSize.MEDIUM);
  const [disabled, setDisabled] = useState(false);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    console.log('페이지 변경:', page);
  };

  const resetToFirstPage = () => {
    setCurrentPage(1);
  };

  return (
    <div className='max-w-4xl mx-auto p-6 space-y-8'>
      <div className='text-center'>
        <h1 className='text-3xl font-bold text-gray-900 mb-2'>
          Pagination 컴포넌트 데모
        </h1>
        <p className='text-gray-600'>
          다양한 설정으로 Pagination 컴포넌트를 테스트해보세요.
        </p>
      </div>

      {/* 현재 상태 표시 */}
      <div className='bg-gray-50 p-4 rounded-lg'>
        <h2 className='text-lg font-semibold mb-3'>현재 상태</h2>
        <div className='grid grid-cols-2 md:grid-cols-4 gap-4 text-sm'>
          <div>
            <span className='font-medium'>현재 페이지:</span> {currentPage}
          </div>
          <div>
            <span className='font-medium'>전체 페이지:</span> {totalPages}
          </div>
          <div>
            <span className='font-medium'>페이지 크기:</span> {pageSize}
          </div>
          <div>
            <span className='font-medium'>버튼 크기:</span> {buttonSize}
          </div>
        </div>
      </div>

      {/* Pagination 컴포넌트 */}
      <div className='bg-white p-6 rounded-lg border shadow-sm'>
        <h2 className='text-lg font-semibold mb-4'>Pagination 컴포넌트</h2>
        <div className='flex justify-center'>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            pageSize={pageSize}
            showPrevNext={showPrevNext}
            showFirstLast={showFirstLast}
            showPageNumbers={showPageNumbers}
            buttonSize={buttonSize}
            disabled={disabled}
          />
        </div>
      </div>

      {/* 설정 패널 */}
      <div className='bg-white p-6 rounded-lg border shadow-sm'>
        <h2 className='text-lg font-semibold mb-4'>설정</h2>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {/* 기본 설정 */}
          <div className='space-y-4'>
            <h3 className='font-medium text-gray-900'>기본 설정</h3>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                전체 페이지 수
              </label>
              <input
                type='number'
                min='1'
                max='100'
                value={totalPages}
                onChange={e => {
                  const value = parseInt(e.target.value);
                  setTotalPages(Math.max(1, value));
                  if (currentPage > value) {
                    setCurrentPage(value);
                  }
                }}
                className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                페이지 크기
              </label>
              <input
                type='number'
                min='3'
                max='10'
                value={pageSize}
                onChange={e =>
                  setPageSize(
                    Math.max(3, Math.min(10, parseInt(e.target.value)))
                  )
                }
                className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                버튼 크기
              </label>
              <select
                value={buttonSize}
                onChange={e => setButtonSize(e.target.value as CommonSize)}
                className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
              >
                <option value={CommonSize.SMALL}>Small</option>
                <option value={CommonSize.MEDIUM}>Medium</option>
                <option value={CommonSize.LARGE}>Large</option>
                <option value={CommonSize.XLARGE}>XLarge</option>
              </select>
            </div>
          </div>

          {/* 표시 옵션 */}
          <div className='space-y-4'>
            <h3 className='font-medium text-gray-900'>표시 옵션</h3>
            <div className='space-y-3'>
              <label className='flex items-center'>
                <input
                  type='checkbox'
                  checked={showPrevNext}
                  onChange={e => setShowPrevNext(e.target.checked)}
                  className='mr-2'
                />
                <span className='text-sm text-gray-700'>
                  이전/다음 버튼 표시
                </span>
              </label>
              <label className='flex items-center'>
                <input
                  type='checkbox'
                  checked={showFirstLast}
                  onChange={e => setShowFirstLast(e.target.checked)}
                  className='mr-2'
                />
                <span className='text-sm text-gray-700'>
                  첫 페이지/마지막 페이지 버튼 표시
                </span>
              </label>
              <label className='flex items-center'>
                <input
                  type='checkbox'
                  checked={showPageNumbers}
                  onChange={e => setShowPageNumbers(e.target.checked)}
                  className='mr-2'
                />
                <span className='text-sm text-gray-700'>페이지 번호 표시</span>
              </label>
              <label className='flex items-center'>
                <input
                  type='checkbox'
                  checked={disabled}
                  onChange={e => setDisabled(e.target.checked)}
                  className='mr-2'
                />
                <span className='text-sm text-gray-700'>비활성화</span>
              </label>
            </div>
          </div>

          {/* 액션 버튼 */}
          <div className='space-y-4'>
            <h3 className='font-medium text-gray-900'>액션</h3>
            <div className='space-y-2'>
              <button
                onClick={resetToFirstPage}
                className='w-full px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors'
              >
                첫 페이지로 이동
              </button>
              <button
                onClick={() => setCurrentPage(Math.floor(totalPages / 2))}
                className='w-full px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors'
              >
                중간 페이지로 이동
              </button>
              <button
                onClick={() => setCurrentPage(totalPages)}
                className='w-full px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors'
              >
                마지막 페이지로 이동
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 사용 예시 코드 */}
      <div className='bg-gray-900 text-gray-100 p-6 rounded-lg'>
        <h2 className='text-lg font-semibold mb-4'>사용 예시 코드</h2>
        <pre className='text-sm overflow-x-auto'>
          <code>{`import { Pagination } from '@/components/ui/Pagination';
import { useState } from 'react';

const MyComponent = () => {
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <Pagination
      currentPage={currentPage}
      totalPages={20}
      onPageChange={setCurrentPage}
      pageSize={5}
      showPrevNext={true}
      showFirstLast={true}
      showPageNumbers={true}
      buttonSize="MEDIUM"
      disabled={false}
    />
  );
};`}</code>
        </pre>
      </div>
    </div>
  );
};
