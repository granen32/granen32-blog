'use client';

import { UploadProgressProps } from './types';

import { cn } from '@/utils/cn';

const UploadProgress = ({
  fileName,
  progress,
  className,
}: UploadProgressProps) => {
  return (
    <div className={cn('w-full', className)}>
      <div className='flex items-center justify-between text-sm text-gray-600 mb-1'>
        <span className='truncate'>{fileName}</span>
        <span>{Math.round(progress)}%</span>
      </div>

      <div className='w-full bg-gray-200 rounded-full h-2'>
        <div
          className='bg-blue-600 h-2 rounded-full transition-all duration-300 ease-out'
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

export default UploadProgress;
