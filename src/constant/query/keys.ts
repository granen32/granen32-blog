/**
 * React Query 키 팩토리
 * 쿼리 키를 중앙에서 관리하여 타입 안정성과 일관성을 보장합니다.
 */

export const queryKeys = {
  // 사용자 관련
  users: {
    all: ['users'] as const,
    lists: () => [...queryKeys.users.all, 'list'] as const,
    list: (params?: Record<string, number>) =>
      [...queryKeys.users.lists(), params] as const,
    details: () => [...queryKeys.users.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.users.details(), id] as const,
  },

  // 포토북 관련
  photobooks: {
    all: ['photobooks'] as const,
    lists: () => [...queryKeys.photobooks.all, 'list'] as const,
    list: (params?: Record<string, number>) =>
      [...queryKeys.photobooks.lists(), params] as const,
    details: () => [...queryKeys.photobooks.all, 'detail'] as const,
    detail: (id: string) => [...queryKeys.photobooks.details(), id] as const,
  },

  // 인증 관련
  auth: {
    all: ['auth'] as const,
    user: () => [...queryKeys.auth.all, 'user'] as const,
    profile: () => [...queryKeys.auth.all, 'profile'] as const,
  },

  // 공통
  common: {
    all: ['common'] as const,
    config: () => [...queryKeys.common.all, 'config'] as const,
  },
} as const;
