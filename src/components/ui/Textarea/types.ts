export interface TextareaProps {
  /** 라벨 텍스트 */
  label?: string;
  /** 플레이스홀더 텍스트 */
  placeholder?: string;
  /** 추가 CSS 클래스 */
  className?: string;
  /** 현재 값 */
  value?: string;
  /** 기본값 */
  defaultValue?: string;
  /** 값 변경 핸들러 */
  onChange?: React.ChangeEventHandler<HTMLTextAreaElement>;
  /** 비활성화 여부 */
  disabled?: boolean;
  /** 필수 입력 여부 */
  required?: boolean;
  /** 에러 메시지 */
  error?: string;
  /** 도움말 텍스트 */
  helperText?: string;
  /** 최소 행 수 */
  rows?: number;
  /** 최대 행 수 */
  maxRows?: number;
  /** 최소 길이 */
  minLength?: number;
  /** 최대 길이 */
  maxLength?: number;
  /** 자동 리사이즈 여부 */
  autoResize?: boolean;
  /** 읽기 전용 여부 */
  readOnly?: boolean;
  /** 자동 포커스 여부 */
  autoFocus?: boolean;
  /** 텍스트 영역 이름 */
  name?: string;
  /** 텍스트 영역 ID */
  id?: string;
}
