import { CommonSize } from '@/constant/ui/common';

// Avatar 크기 타입 - CommonSize enum 값들
export type AvatarSize = `${CommonSize}`;

// Avatar 모양 타입
export type AvatarVariant = 'circle' | 'square' | 'rounded';

// Avatar 상태 타입
export type AvatarStatus = 'online' | 'offline' | 'away' | 'busy';

// Avatar Props 인터페이스
export interface AvatarProps {
  src?: string;
  alt?: string;
  size?: AvatarSize;
  variant?: AvatarVariant;
  status?: AvatarStatus;
  fallback?: string;
  className?: string;
  onClick?: () => void;
  onError?: () => void;
}

// Avatar Group Props 인터페이스
export interface AvatarGroupProps {
  children: React.ReactNode;
  max?: number;
  size?: AvatarSize;
  variant?: AvatarVariant;
  spacing?: number;
  className?: string;
}
