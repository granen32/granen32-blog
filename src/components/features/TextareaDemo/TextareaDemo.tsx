'use client';

import { useState } from 'react';

import { Textarea } from '@/components/ui/Textarea';

export const TextareaDemo = () => {
  const [basicValue, setBasicValue] = useState('');
  const [controlledValue, setControlledValue] =
    useState('제어된 텍스트 영역입니다.');
  const [autoResizeValue, setAutoResizeValue] = useState('');
  const [maxLengthValue, setMaxLengthValue] = useState('');
  const [errorValue, setErrorValue] = useState('');
  const [rows, setRows] = useState(3);
  const [maxRows, setMaxRows] = useState(8);
  const [maxLength, setMaxLength] = useState(100);
  const [autoResize, setAutoResize] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [required, setRequired] = useState(false);
  const [showError, setShowError] = useState(false);

  const resetAll = () => {
    setBasicValue('');
    setControlledValue('제어된 텍스트 영역입니다.');
    setAutoResizeValue('');
    setMaxLengthValue('');
    setErrorValue('');
    setShowError(false);
  };

  return (
    <div className='max-w-4xl mx-auto p-6 space-y-8'>
      <div className='text-center'>
        <h1 className='text-3xl font-bold text-gray-900 mb-2'>
          Textarea 컴포넌트 데모
        </h1>
        <p className='text-gray-600'>
          다양한 설정으로 Textarea 컴포넌트를 테스트해보세요.
        </p>
      </div>

      {/* 기본 Textarea */}
      <div className='bg-white p-6 rounded-lg border shadow-sm'>
        <h2 className='text-lg font-semibold mb-4'>기본 Textarea</h2>
        <div className='max-w-md'>
          <Textarea
            label='기본 텍스트 영역'
            placeholder='텍스트를 입력하세요...'
            value={basicValue}
            onChange={e => setBasicValue(e.target.value)}
            rows={rows}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
          />
        </div>
      </div>

      {/* 자동 리사이즈 Textarea */}
      <div className='bg-white p-6 rounded-lg border shadow-sm'>
        <h2 className='text-lg font-semibold mb-4'>자동 리사이즈 Textarea</h2>
        <div className='max-w-md'>
          <Textarea
            label='자동 리사이즈 텍스트 영역'
            placeholder='텍스트를 입력하면 자동으로 높이가 조정됩니다...'
            value={autoResizeValue}
            onChange={e => setAutoResizeValue(e.target.value)}
            autoResize={autoResize}
            rows={rows}
            maxRows={maxRows}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
          />
        </div>
      </div>

      {/* 최대 길이 제한 Textarea */}
      <div className='bg-white p-6 rounded-lg border shadow-sm'>
        <h2 className='text-lg font-semibold mb-4'>최대 길이 제한 Textarea</h2>
        <div className='max-w-md'>
          <Textarea
            label='최대 길이 제한'
            placeholder={`최대 ${maxLength}자까지 입력 가능합니다...`}
            value={maxLengthValue}
            onChange={e => setMaxLengthValue(e.target.value)}
            maxLength={maxLength}
            rows={rows}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
            helperText={`최대 ${maxLength}자까지 입력 가능합니다.`}
          />
        </div>
      </div>

      {/* 에러 상태 Textarea */}
      <div className='bg-white p-6 rounded-lg border shadow-sm'>
        <h2 className='text-lg font-semibold mb-4'>에러 상태 Textarea</h2>
        <div className='max-w-md'>
          <Textarea
            label='에러가 있는 텍스트 영역'
            placeholder='에러가 발생했습니다...'
            value={errorValue}
            onChange={e => setErrorValue(e.target.value)}
            {...(showError && { error: '이 필드는 필수입니다.' })}
            rows={rows}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
          />
        </div>
      </div>

      {/* 제어된 Textarea */}
      <div className='bg-white p-6 rounded-lg border shadow-sm'>
        <h2 className='text-lg font-semibold mb-4'>제어된 Textarea</h2>
        <div className='max-w-md space-y-4'>
          <Textarea
            label='제어된 텍스트 영역'
            value={controlledValue}
            onChange={e => setControlledValue(e.target.value)}
            rows={rows}
            disabled={disabled}
            readOnly={readOnly}
            required={required}
          />
          <div className='text-sm text-gray-600'>
            현재 값: {controlledValue}
          </div>
          <div className='flex gap-2'>
            <button
              onClick={() => setControlledValue('')}
              className='px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors'
            >
              초기화
            </button>
            <button
              onClick={() =>
                setControlledValue('새로운 텍스트로 변경되었습니다.')
              }
              className='px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors'
            >
              텍스트 변경
            </button>
          </div>
        </div>
      </div>

      {/* 설정 패널 */}
      <div className='bg-white p-6 rounded-lg border shadow-sm'>
        <h2 className='text-lg font-semibold mb-4'>설정</h2>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {/* 기본 설정 */}
          <div className='space-y-4'>
            <h3 className='font-medium text-gray-900'>기본 설정</h3>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                행 수
              </label>
              <input
                type='number'
                min='1'
                max='20'
                value={rows}
                onChange={e => setRows(Math.max(1, parseInt(e.target.value)))}
                className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                최대 행 수 (자동 리사이즈)
              </label>
              <input
                type='number'
                min='1'
                max='20'
                value={maxRows}
                onChange={e =>
                  setMaxRows(Math.max(1, parseInt(e.target.value)))
                }
                className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-gray-700 mb-2'>
                최대 길이
              </label>
              <input
                type='number'
                min='1'
                max='1000'
                value={maxLength}
                onChange={e =>
                  setMaxLength(Math.max(1, parseInt(e.target.value)))
                }
                className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
              />
            </div>
          </div>

          {/* 상태 옵션 */}
          <div className='space-y-4'>
            <h3 className='font-medium text-gray-900'>상태 옵션</h3>
            <div className='space-y-3'>
              <label className='flex items-center'>
                <input
                  type='checkbox'
                  checked={autoResize}
                  onChange={e => setAutoResize(e.target.checked)}
                  className='mr-2'
                />
                <span className='text-sm text-gray-700'>자동 리사이즈</span>
              </label>
              <label className='flex items-center'>
                <input
                  type='checkbox'
                  checked={disabled}
                  onChange={e => setDisabled(e.target.checked)}
                  className='mr-2'
                />
                <span className='text-sm text-gray-700'>비활성화</span>
              </label>
              <label className='flex items-center'>
                <input
                  type='checkbox'
                  checked={readOnly}
                  onChange={e => setReadOnly(e.target.checked)}
                  className='mr-2'
                />
                <span className='text-sm text-gray-700'>읽기 전용</span>
              </label>
              <label className='flex items-center'>
                <input
                  type='checkbox'
                  checked={required}
                  onChange={e => setRequired(e.target.checked)}
                  className='mr-2'
                />
                <span className='text-sm text-gray-700'>필수 입력</span>
              </label>
              <label className='flex items-center'>
                <input
                  type='checkbox'
                  checked={showError}
                  onChange={e => setShowError(e.target.checked)}
                  className='mr-2'
                />
                <span className='text-sm text-gray-700'>에러 표시</span>
              </label>
            </div>
          </div>

          {/* 액션 버튼 */}
          <div className='space-y-4'>
            <h3 className='font-medium text-gray-900'>액션</h3>
            <div className='space-y-2'>
              <button
                onClick={resetAll}
                className='w-full px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors'
              >
                모든 값 초기화
              </button>
              <button
                onClick={() => {
                  setBasicValue('샘플 텍스트입니다.');
                  setAutoResizeValue('자동 리사이즈 텍스트입니다.');
                  setMaxLengthValue('최대 길이 제한 텍스트입니다.');
                }}
                className='w-full px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors'
              >
                샘플 텍스트 입력
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 사용 예시 코드 */}
      <div className='bg-gray-900 text-gray-100 p-6 rounded-lg'>
        <h2 className='text-lg font-semibold mb-4'>사용 예시 코드</h2>
        <pre className='text-sm overflow-x-auto'>
          <code>{`import { Textarea } from '@/components/ui/Textarea';
import { useState } from 'react';

const MyComponent = () => {
  const [value, setValue] = useState('');

  return (
    <Textarea
      label="메시지"
      placeholder="메시지를 입력하세요..."
      value={value}
      onChange={(e) => setValue(e.target.value)}
      rows={4}
      maxLength={200}
      autoResize={true}
      required={true}
      helperText="최대 200자까지 입력 가능합니다."
    />
  );
};`}</code>
        </pre>
      </div>
    </div>
  );
};
