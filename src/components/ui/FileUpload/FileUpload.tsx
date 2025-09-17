'use client';

import React, { useCallback, useRef, useState } from 'react';

import FilePreview from './FilePreview';
import UploadProgress from './UploadProgress';
import { FileUploadProps, FileUploadState, UploadedFile } from './types';

import { cn } from '@/utils/cn';

const FileUpload = ({
  files = [],
  onChange,
  maxFiles = 10,
  maxSize = 100 * 1024 * 1024, // 100MB
  acceptedTypes = [
    'image/jpeg',
    'image/png',
    'image/gif',
    'image/webp',
    'image/svg+xml',
    'application/pdf',
    'text/plain',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-powerpoint',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'video/mp4',
    'video/quicktime',
    'video/x-msvideo',
    'audio/mpeg',
    'audio/wav',
    'audio/ogg',
  ],
  folder = 'uploads',
  dragAndDrop = true,
  multiple = true,
  disabled = false,
  error = false,
  errorMessage,
  helperText,
  label,
  required = false,
  className,
  showProgress = true,
  showPreview = true,
  allowDelete = true,
}: FileUploadProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [state, setState] = useState<FileUploadState>({
    uploading: [],
    progress: {},
    errors: {},
    isDragOver: false,
  });

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const validateFile = useCallback(
    (file: globalThis.File): string | null => {
      // 파일 크기 검증
      if (file.size > maxSize) {
        return `파일 크기가 너무 큽니다. 최대 ${formatFileSize(maxSize)}까지 업로드 가능합니다.`;
      }

      // 파일 타입 검증
      if (!acceptedTypes.includes(file.type)) {
        return '지원되지 않는 파일 형식입니다.';
      }

      return null;
    },
    [maxSize, acceptedTypes]
  );

  const uploadFile = useCallback(
    async (file: globalThis.File): Promise<UploadedFile | null> => {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('folder', folder);

      try {
        const response = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || '업로드 실패');
        }

        const result = await response.json();
        return result.file;
      } catch (error) {
        console.error('파일 업로드 오류:', error);
        throw error;
      }
    },
    [folder]
  );

  const handleFileSelect = useCallback(
    async (selectedFiles: globalThis.FileList | null) => {
      if (!selectedFiles || selectedFiles.length === 0) return;

      const fileArray = Array.from(selectedFiles);
      const maxFilesCount = maxFiles || 10;
      const filesToUpload = fileArray.slice(0, maxFilesCount - files.length);

      if (filesToUpload.length === 0) {
        setState(prev => ({
          ...prev,
          errors: {
            ...prev.errors,
            general: `최대 ${maxFilesCount}개의 파일만 업로드할 수 있습니다.`,
          },
        }));
        return;
      }

      // 파일 검증
      const validFiles: globalThis.File[] = [];
      const errors: Record<string, string> = {};

      filesToUpload.forEach((file, index) => {
        const error = validateFile(file);
        if (error) {
          errors[`file_${index}`] = error;
        } else {
          validFiles.push(file);
        }
      });

      setState(prev => ({
        ...prev,
        uploading: validFiles,
        errors,
      }));

      // 유효한 파일들 업로드
      const uploadPromises = validFiles.map(async (file, index) => {
        const fileId = `upload_${Date.now()}_${index}`;

        // 진행률 초기화
        setState(prev => ({
          ...prev,
          progress: {
            ...prev.progress,
            [fileId]: 0,
          },
        }));

        try {
          // 실제 업로드 (진행률 시뮬레이션)
          const uploadPromise = uploadFile(file);

          // 진행률 시뮬레이션
          const progressInterval = setInterval(() => {
            setState(prev => ({
              ...prev,
              progress: {
                ...prev.progress,
                [fileId]: Math.min(
                  (prev.progress[fileId] || 0) + Math.random() * 20,
                  90
                ),
              },
            }));
          }, 200);

          const uploadedFile = await uploadPromise;

          clearInterval(progressInterval);

          // 완료 상태로 설정
          setState(prev => ({
            ...prev,
            progress: {
              ...prev.progress,
              [fileId]: 100,
            },
          }));

          return uploadedFile;
        } catch (error) {
          setState(prev => ({
            ...prev,
            errors: {
              ...prev.errors,
              [fileId]: error instanceof Error ? error.message : '업로드 실패',
            },
          }));
          return null;
        }
      });

      const results = await Promise.all(uploadPromises);
      const successfulUploads = results.filter(
        (file): file is UploadedFile => file !== null
      );

      if (successfulUploads.length > 0) {
        const newFiles = [...files, ...successfulUploads];
        onChange?.(newFiles);
      }

      // 업로드 상태 초기화
      setState(prev => ({
        ...prev,
        uploading: [],
        progress: {},
        errors: {},
      }));
    },
    [files, maxFiles, onChange, uploadFile, validateFile]
  );

  const handleFileDelete = async (fileToDelete: UploadedFile) => {
    try {
      const response = await fetch(
        `/api/upload?filePath=${fileToDelete.filePath}`,
        {
          method: 'DELETE',
        }
      );

      if (!response.ok) {
        throw new Error('파일 삭제 실패');
      }

      const newFiles = files.filter(file => file.id !== fileToDelete.id);
      onChange?.(newFiles);
    } catch (error) {
      console.error('파일 삭제 오류:', error);
      setState(prev => ({
        ...prev,
        errors: {
          ...prev.errors,
          delete: '파일 삭제 중 오류가 발생했습니다.',
        },
      }));
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!disabled && dragAndDrop) {
      setState(prev => ({ ...prev, isDragOver: true }));
    }
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setState(prev => ({ ...prev, isDragOver: false }));
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setState(prev => ({ ...prev, isDragOver: false }));

    if (disabled) return;

    const droppedFiles = e.dataTransfer.files;
    handleFileSelect(droppedFiles);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFileSelect(e.target.files);
    // input 값 초기화 (같은 파일 재선택 가능하도록)
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleClick = () => {
    if (!disabled) {
      fileInputRef.current?.click();
    }
  };

  const containerClasses = cn(
    'relative border-2 border-dashed rounded-lg transition-colors',
    {
      'border-gray-300 hover:border-gray-400': !error && !state.isDragOver,
      'border-blue-400 bg-blue-50': state.isDragOver && !disabled,
      'border-red-400 bg-red-50': error,
      'border-gray-200 bg-gray-50 cursor-not-allowed': disabled,
      'cursor-pointer': !disabled,
    },
    className
  );

  return (
    <div className='w-full'>
      {label && (
        <label className='block text-sm font-medium text-gray-700 mb-2'>
          {label}
          {required && <span className='text-red-500 ml-1'>*</span>}
        </label>
      )}

      <div
        className={containerClasses}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        <input
          ref={fileInputRef}
          type='file'
          multiple={multiple}
          accept={acceptedTypes.join(',')}
          onChange={handleInputChange}
          disabled={disabled}
          className='hidden'
        />

        <div className='p-6 text-center'>
          <svg
            className='mx-auto h-12 w-12 text-gray-400'
            stroke='currentColor'
            fill='none'
            viewBox='0 0 48 48'
          >
            <path
              d='M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02'
              strokeWidth={2}
              strokeLinecap='round'
              strokeLinejoin='round'
            />
          </svg>

          <div className='mt-4'>
            <p className='text-sm text-gray-600'>
              {dragAndDrop ? (
                <>
                  <span className='font-medium text-blue-600 hover:text-blue-500'>
                    클릭하여 파일을 선택
                  </span>{' '}
                  하거나 여기에 드래그하세요
                </>
              ) : (
                <span className='font-medium text-blue-600 hover:text-blue-500'>
                  클릭하여 파일을 선택하세요
                </span>
              )}
            </p>
            <p className='text-xs text-gray-500 mt-1'>
              최대 {maxFiles}개 파일, 각각 최대 {formatFileSize(maxSize)}
            </p>
          </div>
        </div>
      </div>

      {/* 업로드 진행률 */}
      {showProgress && state.uploading.length > 0 && (
        <div className='mt-4 space-y-2'>
          {state.uploading.map((file, index) => {
            const fileId = `upload_${Date.now()}_${index}`;
            return (
              <UploadProgress
                key={fileId}
                fileName={file.name}
                progress={state.progress[fileId] || 0}
              />
            );
          })}
        </div>
      )}

      {/* 파일 미리보기 */}
      {showPreview && files.length > 0 && (
        <div className='mt-4 space-y-2'>
          {files.map(file => (
            <FilePreview
              key={file.id}
              file={file}
              {...(allowDelete && { onDelete: handleFileDelete })}
              deletable={allowDelete}
            />
          ))}
        </div>
      )}

      {/* 에러 메시지 */}
      {error && errorMessage && (
        <p className='mt-2 text-sm text-red-600'>{errorMessage}</p>
      )}

      {/* 일반 에러 메시지 */}
      {state.errors.general && (
        <p className='mt-2 text-sm text-red-600'>{state.errors.general}</p>
      )}

      {/* 도움말 텍스트 */}
      {helperText && !error && (
        <p className='mt-2 text-sm text-gray-500'>{helperText}</p>
      )}
    </div>
  );
};

export default FileUpload;
