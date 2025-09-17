import { PaginationItem } from './PaginationItem';
import { PaginationProps } from './types';

import { Button } from '@/components/ui/Button';
import { CommonSize } from '@/constant/ui/common';
import { cn } from '@/utils/cn';

export const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  pageSize = 5,
  showPrevNext = true,
  showFirstLast = true,
  showPageNumbers = true,
  className,
  buttonSize = CommonSize.MEDIUM,
  disabled = false,
}: PaginationProps) => {
  // 페이지 범위 계산
  const getPageRange = () => {
    const halfPageSize = Math.floor(pageSize / 2);
    let startPage = Math.max(1, currentPage - halfPageSize);
    let endPage = Math.min(totalPages, currentPage + halfPageSize);

    // 시작 페이지가 1에 가까우면 끝 페이지를 조정
    if (startPage === 1) {
      endPage = Math.min(totalPages, pageSize);
    }

    // 끝 페이지가 마지막 페이지에 가까우면 시작 페이지를 조정
    if (endPage === totalPages) {
      startPage = Math.max(1, totalPages - pageSize + 1);
    }

    return { startPage, endPage };
  };

  const { startPage, endPage } = getPageRange();

  // 페이지 번호 배열 생성
  const pageNumbers = [];
  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  const handlePageChange = (page: number) => {
    if (!disabled && page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      handlePageChange(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      handlePageChange(currentPage + 1);
    }
  };

  const handleFirstPage = () => {
    handlePageChange(1);
  };

  const handleLastPage = () => {
    handlePageChange(totalPages);
  };

  // 페이지가 1개 이하면 pagination 숨김
  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className={cn('flex items-center justify-center gap-2', className)}>
      {/* 첫 페이지 버튼 */}
      {showFirstLast && currentPage > 1 && (
        <Button
          size={buttonSize as CommonSize}
          type='secondary'
          disabled={disabled}
          onClick={handleFirstPage}
          className='min-w-[40px] h-[40px] p-0'
          buttonText='«'
        />
      )}

      {/* 이전 페이지 버튼 */}
      {showPrevNext && (
        <Button
          size={buttonSize as CommonSize}
          type='secondary'
          disabled={disabled || currentPage <= 1}
          onClick={handlePrevPage}
          className='min-w-[40px] h-[40px] p-0'
          buttonText='‹'
        />
      )}

      {/* 페이지 번호들 */}
      {showPageNumbers && (
        <>
          {startPage > 1 && (
            <>
              <PaginationItem
                page={1}
                isCurrent={currentPage === 1}
                disabled={disabled}
                onClick={handlePageChange}
                buttonSize={buttonSize}
              />
              {startPage > 2 && <span className='text-gray-400 px-2'>...</span>}
            </>
          )}

          {pageNumbers.map(page => (
            <PaginationItem
              key={page}
              page={page}
              isCurrent={currentPage === page}
              disabled={disabled}
              onClick={handlePageChange}
              buttonSize={buttonSize}
            />
          ))}

          {endPage < totalPages && (
            <>
              {endPage < totalPages - 1 && (
                <span className='text-gray-400 px-2'>...</span>
              )}
              <PaginationItem
                page={totalPages}
                isCurrent={currentPage === totalPages}
                disabled={disabled}
                onClick={handlePageChange}
                buttonSize={buttonSize}
              />
            </>
          )}
        </>
      )}

      {/* 다음 페이지 버튼 */}
      {showPrevNext && (
        <Button
          size={buttonSize as CommonSize}
          type='secondary'
          disabled={disabled || currentPage >= totalPages}
          onClick={handleNextPage}
          className='min-w-[40px] h-[40px] p-0'
          buttonText='›'
        />
      )}

      {/* 마지막 페이지 버튼 */}
      {showFirstLast && currentPage < totalPages && (
        <Button
          size={buttonSize as CommonSize}
          type='secondary'
          disabled={disabled}
          onClick={handleLastPage}
          className='min-w-[40px] h-[40px] p-0'
          buttonText='»'
        />
      )}
    </div>
  );
};
