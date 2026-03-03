'use client';

import { useState } from 'react';

import { Button } from '@/components/ui/Button/Button';
import { Input } from '@/components/ui/Input/Input';
import ProgressBar from '@/components/ui/ProgressBar/ProgressBar';
import Toggle from '@/components/ui/Toggle/Toggle';
import { CommonSize } from '@/constant/ui/common';

interface TestComponentProps {
  title?: string;
  description?: string;
  initialValue?: string;
  showProgress?: boolean;
}

function TestComponent({
  title = '테스트 컴포넌트',
  description = '다양한 UI 컴포넌트들을 테스트할 수 있는 컴포넌트입니다.',
  initialValue = '',
  showProgress = false,
}: TestComponentProps) {
  const [inputValue, setInputValue] = useState(initialValue);
  const [isToggled, setIsToggled] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleButtonClick = () => {
    window.alert(
      `입력된 값: ${inputValue}\n토글 상태: ${isToggled ? 'ON' : 'OFF'}`
    );
  };

  const handleProgressChange = (value: number) => {
    setProgress(value);
  };

  return (
    <div className='max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md'>
      <div className='mb-6'>
        <h2 className='text-2xl font-bold text-gray-900 mb-2'>{title}</h2>
        <p className='text-gray-600'>{description}</p>
      </div>

      <div className='space-y-6'>
        {/* Input 테스트 */}
        <div>
          <label className='block text-sm font-medium text-gray-700 mb-2'>
            텍스트 입력
          </label>
          <Input
            value={inputValue}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setInputValue(e.target.value)
            }
            placeholder='텍스트를 입력하세요'
            className='w-full'
          />
        </div>

        {/* Toggle 테스트 */}
        <div>
          <label className='block text-sm font-medium text-gray-700 mb-2'>
            토글 스위치
          </label>
          <div className='flex items-center space-x-3'>
            <Toggle checked={isToggled} onChange={setIsToggled} />
            <span className='text-sm text-gray-600'>
              {isToggled ? '활성화됨' : '비활성화됨'}
            </span>
          </div>
        </div>

        {/* Progress Bar 테스트 */}
        {showProgress && (
          <div>
            <label className='block text-sm font-medium text-gray-700 mb-2'>
              진행률: {progress}%
            </label>
            <ProgressBar value={progress} className='mb-2' />
            <div className='flex space-x-2'>
              <Button
                onClick={() => handleProgressChange(Math.max(0, progress - 10))}
                type='secondary'
                size={CommonSize.SMALL}
              >
                -10%
              </Button>
              <Button
                onClick={() =>
                  handleProgressChange(Math.min(100, progress + 10))
                }
                type='secondary'
                size={CommonSize.SMALL}
              >
                +10%
              </Button>
              <Button
                onClick={() => handleProgressChange(0)}
                type='secondary'
                size={CommonSize.SMALL}
              >
                리셋
              </Button>
            </div>
          </div>
        )}

        {/* Button 테스트 */}
        <div className='flex space-x-3'>
          <Button onClick={handleButtonClick} type='primary'>
            결과 확인
          </Button>
          <Button onClick={() => setInputValue('')} type='secondary'>
            초기화
          </Button>
        </div>

        {/* 현재 상태 표시 */}
        <div className='bg-gray-50 p-4 rounded-lg'>
          <h3 className='text-sm font-medium text-gray-700 mb-2'>현재 상태</h3>
          <div className='text-sm text-gray-600 space-y-1'>
            <p>입력값: {inputValue || '(없음)'}</p>
            <p>토글: {isToggled ? 'ON' : 'OFF'}</p>
            {showProgress && <p>진행률: {progress}%</p>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TestComponent;
