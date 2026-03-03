'use client';

import { useToast } from '@/components/ui/Toast/ToastProvider';
import { ToastProps, ToastType } from '@/components/ui/Toast/types';

type ShowToastOptions = Omit<ToastProps, 'id' | 'message'>;

const createToastFactory =
  (addToast: ReturnType<typeof useToast>['addToast'], type: ToastType) =>
  (message: string, title?: string, duration?: number) =>
    addToast({
      message,
      type,
      title,
      duration,
    });

export const useToastActions = () => {
  const { addToast, clearAllToasts, removeToast } = useToast();

  return {
    showToast: (message: string, options: ShowToastOptions = {}) =>
      addToast({
        message,
        ...options,
      }),
    showSuccess: createToastFactory(addToast, 'success'),
    showError: createToastFactory(addToast, 'error'),
    showWarning: createToastFactory(addToast, 'warning'),
    showInfo: createToastFactory(addToast, 'info'),
    clearAllToasts,
    removeToast,
  };
};
