import { ReactNode } from 'react';

export type DatePickerSize = 'sm' | 'md' | 'lg';
export type DatePickerVariant = 'default' | 'outlined' | 'filled';
export type DateFormat =
  | 'YYYY-MM-DD'
  | 'MM/DD/YYYY'
  | 'DD/MM/YYYY'
  | 'YYYY/MM/DD';

export interface DatePickerProps {
  /** 선택된 날짜 */
  value?: Date | null;
  /** 날짜 변경 핸들러 */
  onChange?: (date: Date | null) => void;
  /** 플레이스홀더 텍스트 */
  placeholder?: string;
  /** 비활성화 상태 */
  disabled?: boolean;
  /** 읽기 전용 상태 */
  readOnly?: boolean;
  /** 에러 상태 */
  error?: boolean;
  /** 에러 메시지 */
  errorMessage?: string;
  /** 라벨 */
  label?: string;
  /** 도움말 텍스트 */
  helperText?: string;
  /** 필수 입력 여부 */
  required?: boolean;
  /** 날짜 포맷 */
  format?: DateFormat;
  /** 최소 날짜 */
  minDate?: Date;
  /** 최대 날짜 */
  maxDate?: Date;
  /** 크기 */
  size?: DatePickerSize;
  /** 스타일 변형 */
  variant?: DatePickerVariant;
  /** 클래스명 */
  className?: string;
  /** 아이콘 커스터마이징 */
  icon?: ReactNode;
  /** 날짜 선택기 열림/닫힘 상태 */
  open?: boolean;
  /** 날짜 선택기 열림/닫힘 핸들러 */
  onOpenChange?: (open: boolean) => void;
}

export interface DateRange {
  startDate: Date | null;
  endDate: Date | null;
}

export interface DateRangePickerProps {
  /** 선택된 날짜 범위 */
  value?: DateRange;
  /** 날짜 범위 변경 핸들러 */
  onChange?: (range: DateRange) => void;
  /** 시작 날짜 플레이스홀더 */
  startPlaceholder?: string;
  /** 종료 날짜 플레이스홀더 */
  endPlaceholder?: string;
  /** 비활성화 상태 */
  disabled?: boolean;
  /** 읽기 전용 상태 */
  readOnly?: boolean;
  /** 에러 상태 */
  error?: boolean;
  /** 에러 메시지 */
  errorMessage?: string;
  /** 라벨 */
  label?: string;
  /** 도움말 텍스트 */
  helperText?: string;
  /** 필수 입력 여부 */
  required?: boolean;
  /** 날짜 포맷 */
  format?: DateFormat;
  /** 최소 날짜 */
  minDate?: Date;
  /** 최대 날짜 */
  maxDate?: Date;
  /** 크기 */
  size?: DatePickerSize;
  /** 스타일 변형 */
  variant?: DatePickerVariant;
  /** 클래스명 */
  className?: string;
  /** 아이콘 커스터마이징 */
  icon?: ReactNode;
  /** 날짜 선택기 열림/닫힘 상태 */
  open?: boolean;
  /** 날짜 선택기 열림/닫힘 핸들러 */
  onOpenChange?: (open: boolean) => void;
  /** 날짜 범위 구분자 */
  separator?: string;
}

export interface CalendarProps {
  /** 선택된 날짜 */
  selectedDate?: Date | null;
  /** 날짜 변경 핸들러 */
  onDateChange?: (date: Date | null) => void;
  /** 최소 날짜 */
  minDate?: Date | undefined;
  /** 최대 날짜 */
  maxDate?: Date | undefined;
  /** 현재 월 */
  currentMonth?: Date;
  /** 월 변경 핸들러 */
  onMonthChange?: (month: Date) => void;
  /** 클래스명 */
  className?: string;
}

export interface CalendarHeaderProps {
  /** 현재 월 */
  currentMonth: Date;
  /** 월 변경 핸들러 */
  onMonthChange: (month: Date) => void;
  /** 이전 월으로 이동 */
  onPreviousMonth: () => void;
  /** 다음 월으로 이동 */
  onNextMonth: () => void;
  /** 클래스명 */
  className?: string;
}

export interface CalendarDayProps {
  /** 날짜 */
  date: Date;
  /** 선택된 날짜 */
  selectedDate?: Date | null;
  /** 날짜 변경 핸들러 */
  onDateChange?: (date: Date) => void;
  /** 최소 날짜 */
  minDate?: Date | undefined;
  /** 최대 날짜 */
  maxDate?: Date | undefined;
  /** 현재 월의 날짜인지 */
  isCurrentMonth: boolean;
  /** 오늘 날짜인지 */
  isToday: boolean;
  /** 선택된 날짜인지 */
  isSelected: boolean;
  /** 클래스명 */
  className?: string;
}
