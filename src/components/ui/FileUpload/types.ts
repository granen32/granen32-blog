export interface UploadedFile {
  /** 파일 ID */
  id: string;
  /** 원본 파일명 */
  originalName: string;
  /** 저장된 파일명 */
  fileName: string;
  /** 파일 경로 */
  filePath: string;
  /** 파일 크기 (바이트) */
  size: number;
  /** MIME 타입 */
  type: string;
  /** 업로드 시간 */
  uploadedAt: string;
}

export interface FileUploadProps {
  /** 업로드된 파일 목록 */
  files?: UploadedFile[];
  /** 파일 변경 핸들러 */
  onChange?: (files: UploadedFile[]) => void;
  /** 최대 파일 개수 */
  maxFiles?: number;
  /** 최대 파일 크기 (바이트) */
  maxSize?: number;
  /** 허용된 파일 타입 */
  acceptedTypes?: string[];
  /** 업로드 폴더 */
  folder?: string;
  /** 드래그 앤 드롭 활성화 */
  dragAndDrop?: boolean;
  /** 다중 파일 선택 허용 */
  multiple?: boolean;
  /** 비활성화 상태 */
  disabled?: boolean;
  /** 에러 상태 */
  error?: boolean;
  /** 에러 메시지 */
  errorMessage?: string;
  /** 도움말 텍스트 */
  helperText?: string;
  /** 라벨 */
  label?: string;
  /** 필수 입력 여부 */
  required?: boolean;
  /** 클래스명 */
  className?: string;
  /** 업로드 진행률 표시 */
  showProgress?: boolean;
  /** 미리보기 표시 */
  showPreview?: boolean;
  /** 파일 삭제 허용 */
  allowDelete?: boolean;
}

export interface FileUploadState {
  /** 업로드 중인 파일들 */
  uploading: globalThis.File[];
  /** 업로드 진행률 */
  progress: Record<string, number>;
  /** 에러 상태 */
  errors: Record<string, string>;
  /** 드래그 상태 */
  isDragOver: boolean;
}

export interface FilePreviewProps {
  /** 파일 정보 */
  file: UploadedFile;
  /** 삭제 핸들러 */
  onDelete?: (file: UploadedFile) => void | Promise<void>;
  /** 삭제 가능 여부 */
  deletable?: boolean;
  /** 클래스명 */
  className?: string;
}

export interface UploadProgressProps {
  /** 파일명 */
  fileName: string;
  /** 진행률 (0-100) */
  progress: number;
  /** 클래스명 */
  className?: string;
}

export type FileUploadSize = 'sm' | 'md' | 'lg';
export type FileUploadVariant = 'default' | 'outlined' | 'filled';
