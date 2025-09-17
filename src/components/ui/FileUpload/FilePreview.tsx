'use client';

import React from 'react';

import { FilePreviewProps } from './types';

import { cn } from '@/utils/cn';

const FilePreview = ({
  file,
  onDelete,
  deletable = true,
  className,
}: FilePreviewProps) => {
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) {
      return (
        <svg
          className='w-8 h-8 text-green-500'
          fill='currentColor'
          viewBox='0 0 20 20'
        >
          <path
            fillRule='evenodd'
            d='M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z'
            clipRule='evenodd'
          />
        </svg>
      );
    }

    if (type.startsWith('video/')) {
      return (
        <svg
          className='w-8 h-8 text-blue-500'
          fill='currentColor'
          viewBox='0 0 20 20'
        >
          <path d='M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z' />
        </svg>
      );
    }

    if (type.startsWith('audio/')) {
      return (
        <svg
          className='w-8 h-8 text-purple-500'
          fill='currentColor'
          viewBox='0 0 20 20'
        >
          <path
            fillRule='evenodd'
            d='M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.617.794L4.383 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.383l4-3.794a1 1 0 011.617.794zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z'
            clipRule='evenodd'
          />
        </svg>
      );
    }

    if (type === 'application/pdf') {
      return (
        <svg
          className='w-8 h-8 text-red-500'
          fill='currentColor'
          viewBox='0 0 20 20'
        >
          <path
            fillRule='evenodd'
            d='M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z'
            clipRule='evenodd'
          />
        </svg>
      );
    }

    if (type.includes('word') || type.includes('document')) {
      return (
        <svg
          className='w-8 h-8 text-blue-600'
          fill='currentColor'
          viewBox='0 0 20 20'
        >
          <path
            fillRule='evenodd'
            d='M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z'
            clipRule='evenodd'
          />
        </svg>
      );
    }

    if (type.includes('excel') || type.includes('spreadsheet')) {
      return (
        <svg
          className='w-8 h-8 text-green-600'
          fill='currentColor'
          viewBox='0 0 20 20'
        >
          <path
            fillRule='evenodd'
            d='M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z'
            clipRule='evenodd'
          />
        </svg>
      );
    }

    if (type.includes('powerpoint') || type.includes('presentation')) {
      return (
        <svg
          className='w-8 h-8 text-orange-500'
          fill='currentColor'
          viewBox='0 0 20 20'
        >
          <path
            fillRule='evenodd'
            d='M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z'
            clipRule='evenodd'
          />
        </svg>
      );
    }

    // 기본 파일 아이콘
    return (
      <svg
        className='w-8 h-8 text-gray-500'
        fill='currentColor'
        viewBox='0 0 20 20'
      >
        <path
          fillRule='evenodd'
          d='M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z'
          clipRule='evenodd'
        />
      </svg>
    );
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete?.(file);
  };

  return (
    <div
      className={cn(
        'flex items-center justify-between p-3 bg-gray-50 rounded-lg border',
        className
      )}
    >
      <div className='flex items-center space-x-3'>
        {getFileIcon(file.type)}
        <div className='flex-1 min-w-0'>
          <p className='text-sm font-medium text-gray-900 truncate'>
            {file.originalName}
          </p>
          <p className='text-xs text-gray-500'>
            {formatFileSize(file.size)} •{' '}
            {new Date(file.uploadedAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className='flex items-center space-x-2'>
        {file.type.startsWith('image/') && (
          <a
            href={file.filePath}
            target='_blank'
            rel='noopener noreferrer'
            className='text-blue-600 hover:text-blue-800 text-sm'
          >
            미리보기
          </a>
        )}

        <a
          href={file.filePath}
          download={file.originalName}
          className='text-gray-600 hover:text-gray-800 text-sm'
        >
          다운로드
        </a>

        {deletable && onDelete && (
          <button
            onClick={handleDelete}
            className='text-red-600 hover:text-red-800 text-sm'
          >
            삭제
          </button>
        )}
      </div>
    </div>
  );
};

export default FilePreview;
