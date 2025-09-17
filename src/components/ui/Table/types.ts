import { ReactNode } from 'react';

export type TableSize = 'sm' | 'md' | 'lg';
export type TableVariant = 'default' | 'bordered' | 'striped' | 'hoverable';
export type TableAlignment = 'left' | 'center' | 'right';

export interface TableColumn<T = Record<string, unknown>> {
  /** 컬럼 키 (데이터 접근용) */
  key: keyof T;
  /** 컬럼 헤더 라벨 */
  label: ReactNode;
  /** 컬럼 너비 */
  width?: string | number;
  /** 정렬 가능 여부 */
  sortable?: boolean;
  /** 정렬 방향 */
  sortDirection?: 'asc' | 'desc';
  /** 정렬 함수 */
  sortFn?: (a: T, b: T) => number;
  /** 셀 렌더링 함수 */
  render?: (value: T[keyof T], record: T, index: number) => ReactNode;
  /** 헤더 정렬 */
  align?: TableAlignment;
  /** 셀 정렬 */
  cellAlign?: TableAlignment;
  /** 고정 컬럼 여부 */
  fixed?: 'left' | 'right';
  /** 숨김 여부 */
  hidden?: boolean;
  /** 컬럼 클래스명 */
  className?: string;
}

export interface TableProps<T = Record<string, unknown>> {
  /** 테이블 데이터 */
  data: T[];
  /** 컬럼 정의 */
  columns: TableColumn<T>[];
  /** 테이블 크기 */
  size?: TableSize;
  /** 테이블 스타일 변형 */
  variant?: TableVariant;
  /** 로딩 상태 */
  loading?: boolean;
  /** 빈 데이터 메시지 */
  emptyText?: ReactNode;
  /** 행 클릭 핸들러 */
  onRowClick?: (record: T, index: number) => void;
  /** 행 선택 가능 여부 */
  selectable?: boolean;
  /** 선택된 행들 */
  selectedRows?: T[];
  /** 행 선택 핸들러 */
  onSelectionChange?: (selectedRows: T[]) => void;
  /** 정렬 변경 핸들러 */
  onSortChange?: (column: TableColumn<T>, direction: 'asc' | 'desc') => void;
  /** 테이블 클래스명 */
  className?: string;
  /** 테이블 헤더 클래스명 */
  headerClassName?: string;
  /** 테이블 바디 클래스명 */
  bodyClassName?: string;
  /** 행 클래스명 */
  rowClassName?: string | ((record: T, index: number) => string);
  /** 셀 클래스명 */
  cellClassName?:
    | string
    | ((record: T, column: TableColumn<T>, index: number) => string);
}

export interface TableHeaderProps<T = Record<string, unknown>> {
  columns: TableColumn<T>[];
  sortable?: boolean;
  onSort?: (column: TableColumn<T>, direction: 'asc' | 'desc') => void;
  className?: string;
}

export interface TableBodyProps<T = Record<string, unknown>> {
  data: T[];
  columns: TableColumn<T>[];
  onRowClick?: (record: T, index: number) => void;
  selectable?: boolean;
  selectedRows?: T[];
  onSelectionChange?: (selectedRows: T[]) => void;
  rowClassName?: string | ((record: T, index: number) => string) | undefined;
  cellClassName?:
    | string
    | ((record: T, column: TableColumn<T>, index: number) => string)
    | undefined;
  className?: string;
}

export interface TableRowProps<T = Record<string, unknown>> {
  record: T;
  columns: TableColumn<T>[];
  index: number;
  onRowClick?: (record: T, index: number) => void;
  selectable?: boolean;
  selected?: boolean;
  onSelectionChange?: (selected: boolean) => void;
  rowClassName?: string | ((record: T, index: number) => string) | undefined;
  cellClassName?:
    | string
    | ((record: T, column: TableColumn<T>, index: number) => string)
    | undefined;
}

export interface TableCellProps<T = Record<string, unknown>> {
  value: T[keyof T];
  record: T;
  column: TableColumn<T>;
  index: number;
  className?:
    | string
    | ((record: T, column: TableColumn<T>, index: number) => string)
    | undefined;
}
