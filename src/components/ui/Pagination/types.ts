export interface PaginationProps {
  /** 현재 페이지 */
  currentPage: number;
  /** 전체 페이지 수 */
  totalPages: number;
  /** 페이지 변경 핸들러 */
  onPageChange: (page: number) => void;
  /** 페이지 크기 (한 번에 보여줄 페이지 수) */
  pageSize?: number;
  /** 이전/다음 버튼 표시 여부 */
  showPrevNext?: boolean;
  /** 첫 페이지/마지막 페이지 버튼 표시 여부 */
  showFirstLast?: boolean;
  /** 페이지 번호 표시 여부 */
  showPageNumbers?: boolean;
  /** 커스텀 클래스명 */
  className?: string;
  /** 버튼 크기 */
  buttonSize?: 'SMALL' | 'MEDIUM' | 'LARGE' | 'XLARGE';
  /** 비활성화 여부 */
  disabled?: boolean;
}

export interface PaginationItemProps {
  /** 페이지 번호 */
  page: number;
  /** 현재 페이지인지 여부 */
  isCurrent?: boolean;
  /** 비활성화 여부 */
  disabled?: boolean;
  /** 클릭 핸들러 */
  onClick: (page: number) => void;
  /** 버튼 크기 */
  buttonSize?: 'SMALL' | 'MEDIUM' | 'LARGE' | 'XLARGE';
}
